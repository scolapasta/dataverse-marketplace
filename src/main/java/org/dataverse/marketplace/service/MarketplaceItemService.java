package org.dataverse.marketplace.service;

import org.dataverse.marketplace.model.MarketplaceItem;
import org.dataverse.marketplace.model.User;
import org.dataverse.marketplace.model.enums.ItemStatus;
import org.dataverse.marketplace.repository.MarketplaceItemRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class MarketplaceItemService {

    @Autowired
    private MarketplaceItemRepo marketplaceItemRepo;

    public boolean isAdmin(User currentUser) {
        return currentUser != null &&
            currentUser.getRoles().stream().anyMatch(role -> "ADMIN".equals(role.getName()));
    }

    public boolean canViewItem(MarketplaceItem item, Authentication authentication) {
        if (item == null) {
            return false;
        }

        if (item.getStatus() != ItemStatus.DRAFT) {
            return true;
        }

        boolean isAuthenticated = authentication != null
            && authentication.isAuthenticated()
            && !(authentication instanceof AnonymousAuthenticationToken);

        if (!isAuthenticated) {
            return false;
        }

        boolean isAdmin = authentication.getAuthorities().stream()
            .anyMatch(a -> "ADMIN".equals(a.getAuthority()));

        if (isAdmin) {
            return true;
        }

        return authentication.getName().equals(item.getOwner().getUsername());
    }

    public void makeItemPublic(Long itemId) {
        MarketplaceItem item = marketplaceItemRepo.findById(itemId)
            .orElseThrow(() -> new RuntimeException("Item not found"));
        item.setStatus(ItemStatus.PUBLIC);
        marketplaceItemRepo.save(item);
    }

    public void makeItemDraft(Long itemId) {
        MarketplaceItem item = marketplaceItemRepo.findById(itemId)
            .orElseThrow(() -> new RuntimeException("Item not found"));
        item.setStatus(ItemStatus.DRAFT);
        marketplaceItemRepo.save(item);
    }
}
