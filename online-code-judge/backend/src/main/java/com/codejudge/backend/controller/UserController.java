package com.codejudge.backend.controller;

import com.codejudge.backend.model.Submission;
import com.codejudge.backend.model.User;
import com.codejudge.backend.repository.SubmissionRepository;
import com.codejudge.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;

    @GetMapping("/{id}/profile")
    public ResponseEntity<?> getProfile(@PathVariable Long id) {
        User user = userRepository.findById(id).orElse(null);
        if (user == null) return ResponseEntity.notFound().build();

        List<Submission> submissions = submissionRepository.findByUserId(id);

        long totalSubmissions = submissions.size();
        long accepted = submissions.stream().filter(s -> s.getStatus() == Submission.Status.ACCEPTED).count();
        long wrongAnswer = submissions.stream().filter(s -> s.getStatus() == Submission.Status.WRONG_ANSWER).count();
        long runtimeError = submissions.stream().filter(s -> s.getStatus() == Submission.Status.RUNTIME_ERROR).count();
        long compileError = submissions.stream().filter(s -> s.getStatus() == Submission.Status.COMPILE_ERROR).count();

        Set<Long> solvedProblemIds = submissions.stream()
                .filter(s -> s.getStatus() == Submission.Status.ACCEPTED)
                .map(s -> s.getProblem().getId())
                .collect(Collectors.toSet());

        List<Map<String, Object>> recentSubmissions = submissions.stream()
                .sorted(Comparator.comparing(Submission::getSubmittedAt).reversed())
                .limit(20)
                .map(s -> {
                    Map<String, Object> m = new LinkedHashMap<>();
                    m.put("id", s.getId());
                    m.put("problemId", s.getProblem().getId());
                    m.put("problemTitle", s.getProblem().getTitle());
                    m.put("language", s.getLanguage());
                    m.put("status", s.getStatus().name());
                    m.put("submittedAt", s.getSubmittedAt().toString());
                    return m;
                })
                .collect(Collectors.toList());

        Map<String, Object> profile = new LinkedHashMap<>();
        profile.put("id", user.getId());
        profile.put("username", user.getUsername());
        profile.put("email", user.getEmail());
        profile.put("role", user.getRole().name());
        profile.put("joinedAt", user.getCreatedAt().toString());
        profile.put("totalSubmissions", totalSubmissions);
        profile.put("accepted", accepted);
        profile.put("wrongAnswer", wrongAnswer);
        profile.put("runtimeError", runtimeError);
        profile.put("compileError", compileError);
        profile.put("solvedCount", solvedProblemIds.size());
        profile.put("recentSubmissions", recentSubmissions);

        return ResponseEntity.ok(profile);
    }
}
