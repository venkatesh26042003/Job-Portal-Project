package com.example.jobportal.controller;

import com.example.jobportal.entity.Job;
import com.example.jobportal.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:50745"})
@RestController
@RequestMapping("/api/jobs")
public class JobController {
    @Autowired
    private JobService jobService;

    @GetMapping
    public List<Job> all(){ return jobService.getAll(); }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable Long id){
        Job j = jobService.getById(id);
        if(j==null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(j);
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Job j){
        Job saved = jobService.save(j);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Job updated){
        Job j = jobService.update(id, updated);
        if(j==null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(j);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id){
        boolean ok = jobService.delete(id);
        if(!ok) return ResponseEntity.notFound().build();
        return ResponseEntity.ok("Deleted");
    }

    @GetMapping("/employer/{employerId}")
    public List<Job> byEmployer(@PathVariable Long employerId){ return jobService.getByEmployer(employerId); }
}
