package com.ijse.researchtrack.milestone;

import com.ijse.researchtrack.common.ResourceNotFoundException;
import com.ijse.researchtrack.common.UnauthorizedException;
import com.ijse.researchtrack.common.UserRole;
import com.ijse.researchtrack.project.Project;
import com.ijse.researchtrack.project.ProjectService;
import com.ijse.researchtrack.user.User;
import com.ijse.researchtrack.user.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class MilestoneService {

    private final MilestoneRepository milestoneRepository;
    private final ProjectService projectService;
    private final UserService userService;

    @Autowired
    public MilestoneService(MilestoneRepository milestoneRepository, ProjectService projectService,
            UserService userService) {
        this.milestoneRepository = milestoneRepository;
        this.projectService = projectService;
        this.userService = userService;
    }

    public List<MilestoneDTO> getMilestonesByProjectId(String projectId) {
        projectService.getProjectEntityById(projectId); // Verify project exists
        return milestoneRepository.findByProjectId(projectId).stream()
                .map(MilestoneDTO::new)
                .collect(Collectors.toList());
    }

    public MilestoneDTO getMilestoneById(String id) {
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));
        return new MilestoneDTO(milestone);
    }

    public MilestoneDTO createMilestone(String projectId, MilestoneRequest request, String currentUserId) {
        Project project = projectService.getProjectEntityById(projectId);
        User createdBy = userService.getUserEntityById(currentUserId);

        Milestone milestone = new Milestone();
        milestone.setId(UUID.randomUUID().toString());
        milestone.setProject(project);
        milestone.setTitle(request.getTitle());
        milestone.setDescription(request.getDescription());
        milestone.setDueDate(request.getDueDate());
        milestone.setIsCompleted(false);
        milestone.setCreatedBy(createdBy);

        Milestone savedMilestone = milestoneRepository.save(milestone);
        return new MilestoneDTO(savedMilestone);
    }

    public MilestoneDTO updateMilestone(String id, MilestoneRequest request, String currentUserId,
            UserRole currentUserRole) {
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        // Check authorization: ADMIN, PI, MEMBER, or creator can update
        Project project = milestone.getProject();
        boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                currentUserRole == UserRole.MEMBER ||
                project.getPi().getId().equals(currentUserId) ||
                milestone.getCreatedBy().getId().equals(currentUserId);

        if (!isAuthorized) {
            throw new UnauthorizedException("You don't have permission to update this milestone");
        }

        milestone.setTitle(request.getTitle());
        milestone.setDescription(request.getDescription());
        milestone.setDueDate(request.getDueDate());

        Milestone updatedMilestone = milestoneRepository.save(milestone);
        return new MilestoneDTO(updatedMilestone);
    }

    public MilestoneDTO toggleMilestoneCompletion(String id, String currentUserId, UserRole currentUserRole) {
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        // Check authorization: ADMIN, PI, MEMBER can toggle completion
        Project project = milestone.getProject();
        boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                currentUserRole == UserRole.MEMBER ||
                project.getPi().getId().equals(currentUserId) ||
                milestone.getCreatedBy().getId().equals(currentUserId);

        if (!isAuthorized) {
            throw new UnauthorizedException("You don't have permission to update this milestone");
        }

        milestone.setIsCompleted(!milestone.getIsCompleted());
        Milestone updatedMilestone = milestoneRepository.save(milestone);
        return new MilestoneDTO(updatedMilestone);
    }

    public void deleteMilestone(String id, String currentUserId, UserRole currentUserRole) {
        Milestone milestone = milestoneRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Milestone not found with id: " + id));

        // Check authorization: Only ADMIN and PI can delete milestones
        Project project = milestone.getProject();
        boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                project.getPi().getId().equals(currentUserId);

        if (!isAuthorized) {
            throw new UnauthorizedException("Only ADMIN or PI can delete milestones");
        }

        milestoneRepository.delete(milestone);
    }
}
