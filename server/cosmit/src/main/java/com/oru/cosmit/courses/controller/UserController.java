package com.oru.cosmit.courses.controller;


import com.oru.cosmit.auth.entity.UserEntity;
import com.oru.cosmit.courses.service.UserService;
import com.oru.cosmit.courses.entity.User;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping
    public List<UserEntity> getUsers() {
        return userService.getAllUsers();
    }
}
