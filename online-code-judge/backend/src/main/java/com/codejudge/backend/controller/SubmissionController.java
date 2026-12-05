package com.codejudge.backend.controller;

import com.codejudge.backend.dto.SubmissionRequest;
import com.codejudge.backend.model.Submission;
import com.codejudge.backend.repository.ProblemRepository;
import com.codejudge.backend.repository.SubmissionRepository;
import com.codejudge.backend.repository.UserRepository;
import com.codejudge.backend.service.JudgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/submissions")
@RequiredArgsConstructor
public class SubmissionController {

    private final SubmissionRepository submissionRepository;
    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final JudgeService judgeService;

    @PostMapping
    public ResponseEntity<?> submit(@RequestBody SubmissionRequest req) {
        var user = userRepository.findById(req.getUserId()).orElse(null);
        var problem = problemRepository.findById(req.getProblemId()).orElse(null);

        if (user == null || problem == null)
            return ResponseEntity.badRequest().body("Invalid user or problem");

        Submission submission = new Submission();
        submission.setUser(user);
        submission.setProblem(problem);
        submission.setCode(req.getCode());
        submission.setLanguage(req.getLanguage());
        submission.setStatus(Submission.Status.PENDING);
        submissionRepository.save(submission);

        // Judge the code
        Submission.Status verdict = judgeService.judge(req.getCode(), req.getLanguage());
        submission.setStatus(verdict);
        submissionRepository.save(submission);

        return ResponseEntity.ok(submission);
    }

    @GetMapping("/user/{userId}")
    public List<Submission> byUser(@PathVariable Long userId) {
        return submissionRepository.findByUserId(userId);
    }

    @GetMapping("/problem/{problemId}")
    public List<Submission> byProblem(@PathVariable Long problemId) {
        return submissionRepository.findByProblemId(problemId);
    }
}
