package com.oru.cosmit.post.repository;

public interface CommentCountProjection {
    Long getPostId();
    Long getCommentCount();
}