package org.dataverse.marketplace.repository;

import java.util.List;

import org.dataverse.marketplace.model.License;
import org.dataverse.marketplace.model.enums.ItemStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface LicenseRepo extends JpaRepository<License, Long> {

    List<License> findByOwnerId(Long ownerId);

    @Query("SELECT l FROM License l " +
           "WHERE (:isAdmin = true OR l.status = org.dataverse.marketplace.model.enums.ItemStatus.PUBLIC OR (:userId IS NOT NULL AND l.owner.id = :userId)) " +
           "AND (:status IS NULL OR l.status = :status) " +
           "AND (:active IS NULL OR l.active = :active) " +
           "ORDER BY COALESCE(l.sortOrder, 2147483647), l.name")
    List<License> findByVisibilityAndFilters(
        @Param("isAdmin") boolean isAdmin,
        @Param("userId") Long userId,
        @Param("status") ItemStatus status,
        @Param("active") Boolean active
    );
}
