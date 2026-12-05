package com.codejudge.backend.service;

import com.codejudge.backend.model.Submission;
import org.springframework.stereotype.Service;

import java.io.*;
import java.nio.file.*;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
public class JudgeService {

    private static final int TIMEOUT_SECONDS = 10;

    public Submission.Status judge(String code, String language) {
        String tmpDir = System.getProperty("java.io.tmpdir");
        String id = UUID.randomUUID().toString().replace("-", "").substring(0, 8);
        Path workDir = Paths.get(tmpDir, "judge_" + id);

        try {
            Files.createDirectories(workDir);
            return runJudge(code, language, workDir);
        } catch (Exception e) {
            return Submission.Status.RUNTIME_ERROR;
        } finally {
            deleteDir(workDir.toFile());
        }
    }

    private Submission.Status runJudge(String code, String language, Path workDir) throws Exception {
        String[] compileCmd = null;
        String[] runCmd;
        String fileName;

        switch (language.toLowerCase()) {
            case "java" -> {
                fileName = "Solution.java";
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"javac", workDir.resolve(fileName).toString()};
                runCmd = new String[]{"java", "-cp", workDir.toString(), "Solution"};
            }
            case "python" -> {
                fileName = "solution.py";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"python", workDir.resolve(fileName).toString()};
            }
            case "cpp" -> {
                fileName = "solution.cpp";
                String outFile = workDir.resolve("solution.exe").toString();
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"g++", "-o", outFile, workDir.resolve(fileName).toString()};
                runCmd = new String[]{outFile};
            }
            case "c" -> {
                fileName = "solution.c";
                String outFile = workDir.resolve("solution.exe").toString();
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"gcc", "-o", outFile, workDir.resolve(fileName).toString()};
                runCmd = new String[]{outFile};
            }
            case "javascript" -> {
                fileName = "solution.js";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"node", workDir.resolve(fileName).toString()};
            }
            case "typescript" -> {
                fileName = "solution.ts";
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"tsc", "--outDir", workDir.toString(), workDir.resolve(fileName).toString()};
                runCmd = new String[]{"node", workDir.resolve("solution.js").toString()};
            }
            case "go" -> {
                fileName = "solution.go";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"go", "run", workDir.resolve(fileName).toString()};
            }
            case "rust" -> {
                fileName = "solution.rs";
                String outFile = workDir.resolve("solution.exe").toString();
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"rustc", "-o", outFile, workDir.resolve(fileName).toString()};
                runCmd = new String[]{outFile};
            }
            case "kotlin" -> {
                fileName = "solution.kt";
                String jarFile = workDir.resolve("solution.jar").toString();
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"kotlinc", workDir.resolve(fileName).toString(), "-include-runtime", "-d", jarFile};
                runCmd = new String[]{"java", "-jar", jarFile};
            }
            case "csharp" -> {
                fileName = "Solution.cs";
                String outFile = workDir.resolve("solution.exe").toString();
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"csc", "-out:" + outFile, workDir.resolve(fileName).toString()};
                runCmd = new String[]{outFile};
            }
            case "ruby" -> {
                fileName = "solution.rb";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"ruby", workDir.resolve(fileName).toString()};
            }
            case "php" -> {
                fileName = "solution.php";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"php", workDir.resolve(fileName).toString()};
            }
            case "swift" -> {
                fileName = "solution.swift";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"swift", workDir.resolve(fileName).toString()};
            }
            case "scala" -> {
                fileName = "Solution.scala";
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"scalac", "-d", workDir.toString(), workDir.resolve(fileName).toString()};
                runCmd = new String[]{"scala", "-cp", workDir.toString(), "Solution"};
            }
            case "bash" -> {
                fileName = "solution.sh";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"bash", workDir.resolve(fileName).toString()};
            }
            case "r" -> {
                fileName = "solution.r";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"Rscript", workDir.resolve(fileName).toString()};
            }
            case "dart" -> {
                fileName = "solution.dart";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"dart", "run", workDir.resolve(fileName).toString()};
            }
            case "lua" -> {
                fileName = "solution.lua";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"lua", workDir.resolve(fileName).toString()};
            }
            case "perl" -> {
                fileName = "solution.pl";
                Files.writeString(workDir.resolve(fileName), code);
                runCmd = new String[]{"perl", workDir.resolve(fileName).toString()};
            }
            case "haskell" -> {
                fileName = "solution.hs";
                String outFile = workDir.resolve("solution.exe").toString();
                Files.writeString(workDir.resolve(fileName), code);
                compileCmd = new String[]{"ghc", "-o", outFile, workDir.resolve(fileName).toString()};
                runCmd = new String[]{outFile};
            }
            default -> {
                return Submission.Status.COMPILE_ERROR;
            }
        }

        // Compile step
        if (compileCmd != null) {
            int exitCode = runProcess(compileCmd, workDir);
            if (exitCode != 0) return Submission.Status.COMPILE_ERROR;
        }

        // Run step
        int exitCode = runProcess(runCmd, workDir);
        if (exitCode == 0) return Submission.Status.ACCEPTED;
        if (exitCode == 124) return Submission.Status.RUNTIME_ERROR; // timeout
        return Submission.Status.RUNTIME_ERROR;
    }

    private int runProcess(String[] cmd, Path workDir) throws Exception {
        ProcessBuilder pb = new ProcessBuilder(cmd);
        pb.directory(workDir.toFile());
        pb.redirectErrorStream(true);
        Process process = pb.start();
        boolean finished = process.waitFor(TIMEOUT_SECONDS, TimeUnit.SECONDS);
        if (!finished) {
            process.destroyForcibly();
            return 124;
        }
        return process.exitValue();
    }

    private void deleteDir(File dir) {
        if (dir.isDirectory()) for (File f : dir.listFiles()) deleteDir(f);
        dir.delete();
    }
}
