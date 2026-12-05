package com.codejudge.backend.dto;

import lombok.Data;

@Data
public class SubmissionRequest {
    private Long userId;
    private Long problemId;
    private String code;
    private String language;
}
