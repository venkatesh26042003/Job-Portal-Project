package com.example.jobportal.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.jobportal.entity.Job;
import com.example.jobportal.repository.JobRepository;
import java.util.List;
import java.util.Optional;

@Service
public class JobService {
    @Autowired
    private JobRepository jobRepository;

    public List<Job> getAll(){ return jobRepository.findAll(); }
    public Job getById(Long id){ return jobRepository.findById(id).orElse(null); }
    public Job save(Job j){ return jobRepository.save(j); }

    public Job update(Long id, Job updated){
        Optional<Job> o = jobRepository.findById(id);
        if(!o.isPresent()) return null;
        Job j = o.get();
        j.setTitle(updated.getTitle());
        j.setDescription(updated.getDescription());
        j.setLocation(updated.getLocation());
        j.setSkills(updated.getSkills());
        j.setSalary(updated.getSalary());
        j.setEmployerId(updated.getEmployerId());
        return jobRepository.save(j);
    }

    public boolean delete(Long id){
        if(!jobRepository.existsById(id)) return false;
        jobRepository.deleteById(id);
        return true;
    }

    public List<Job> getByEmployer(Long employerId){ return jobRepository.findByEmployerId(employerId); }
}
