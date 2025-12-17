package com.example.jobportal.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import com.example.jobportal.entity.User;
import com.example.jobportal.repository.UserRepository;
import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    public List<User> getAll(){ return userRepository.findAll(); }
    public User getById(Long id){ return userRepository.findById(id).orElse(null); }
    public User findByEmail(String email){ return userRepository.findByEmail(email); }

    public User register(User u){
        if(u.getEmail()==null || u.getPassword()==null) return null;
        if(userRepository.findByEmail(u.getEmail())!=null) return null;
        u.setPassword(passwordEncoder.encode(u.getPassword()));
        return userRepository.save(u);
    }

    public User authenticate(String email, String rawPassword){
        User u = userRepository.findByEmail(email);
        if(u==null) return null;
        if(passwordEncoder.matches(rawPassword, u.getPassword())) return u;
        return null;
    }

    public User update(Long id, User updated){
        Optional<User> o = userRepository.findById(id);
        if(!o.isPresent()) return null;
        User u = o.get();
        u.setName(updated.getName());
        u.setEmail(updated.getEmail());
        if(updated.getPassword()!=null && !updated.getPassword().isEmpty()){
            u.setPassword(passwordEncoder.encode(updated.getPassword()));
        }
        u.setRole(updated.getRole());
        return userRepository.save(u);
    }

    public boolean delete(Long id){
        if(!userRepository.existsById(id)) return false;
        userRepository.deleteById(id);
        return true;
    }
}
