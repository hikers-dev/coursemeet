package com.oru.cosmit.courses.dto;

import com.oru.cosmit.courses.entity.Course;
import lombok.Getter;
//import org.locationtech.jts.geom.LineString;
//import org.locationtech.jts.geom.Polygon;
import java.time.LocalDateTime;


@Getter
public class CourseResponseDTO {
    private Long id;
    private String name;
    private String type;
    private Double distance;
    private Double altitude;
    private String description;
    private String level;
    private LocalDateTime createdAt;
    private String route;
    private String bbox;

    public CourseResponseDTO(Course course) {
        this.id = course.getId();
        this.name = course.getName();
        this.type = course.getType();
        this.distance = course.getDistance();
        this.altitude = course.getAltitude();
        this.description = course.getDescription();
        this.level = course.getLevel();
        this.createdAt = course.getCreatedAt();
        this.bbox = course.getBbox().toText();
        this.route = course.getRoute().toText();


    }
}