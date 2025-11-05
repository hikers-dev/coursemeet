package com.oru.cosmit.courses.service;


import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.courses.entity.User;
import com.oru.cosmit.auth.repository.UserRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public List<UserEntity> getAllUsers() {
        return userRepository.findAll();
    }
}