package com.example.jobportal.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "jobs")
public class Job {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    @Column(length = 2000)
    private String description;
    private String location;
    private String skills;
    private Double salary;

    // reference to employer user id
    private Long employerId;

    public Job(){}

    // getters and setters
    public Long getId(){return id;}
    public void setId(Long id){this.id=id;}
    public String getTitle(){return title;}
    public void setTitle(String t){this.title=t;}
    public String getDescription(){return description;}
    public void setDescription(String d){this.description=d;}
    public String getLocation(){return location;}
    public void setLocation(String l){this.location=l;}
    public String getSkills(){return skills;}
    public void setSkills(String s){this.skills=s;}
    public Double getSalary(){return salary;}
    public void setSalary(Double s){this.salary=s;}
    public Long getEmployerId(){return employerId;}
    public void setEmployerId(Long id){this.employerId=id;}
}
