package com.ijse.researchtrack.document;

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
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final ProjectService projectService;
    private final UserService userService;

    @Autowired
    public DocumentService(DocumentRepository documentRepository, ProjectService projectService,
            UserService userService) {
        this.documentRepository = documentRepository;
        this.projectService = projectService;
        this.userService = userService;
    }

    public List<DocumentDTO> getDocumentsByProjectId(String projectId) {
        projectService.getProjectEntityById(projectId); // Verify project exists
        return documentRepository.findByProjectId(projectId).stream()
                .map(DocumentDTO::new)
                .collect(Collectors.toList());
    }

    public DocumentDTO getDocumentById(String id) {
        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));
        return new DocumentDTO(document);
    }

    public DocumentDTO createDocument(String projectId, DocumentRequest request, String currentUserId) {
        Project project = projectService.getProjectEntityById(projectId);
        User uploadedBy = userService.getUserEntityById(currentUserId);

        Document document = new Document();
        document.setId(UUID.randomUUID().toString());
        document.setProject(project);
        document.setTitle(request.getTitle());
        document.setDescription(request.getDescription());
        document.setUrlOrPath(request.getUrlOrPath());
        document.setUploadedBy(uploadedBy);

        Document savedDocument = documentRepository.save(document);
        return new DocumentDTO(savedDocument);
    }

    public void deleteDocument(String id, String currentUserId, UserRole currentUserRole) {
        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + id));

        // Only ADMIN or PI can delete documents
        Project project = document.getProject();
        boolean isAuthorized = currentUserRole == UserRole.ADMIN ||
                project.getPi().getId().equals(currentUserId);

        if (!isAuthorized) {
            throw new UnauthorizedException("Only ADMIN or PI can delete documents");
        }

        documentRepository.delete(document);
    }
}
