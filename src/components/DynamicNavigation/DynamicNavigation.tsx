import { useState } from 'react';
import { AppBar, Toolbar, Box, Button, Menu, MenuItem, Typography } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import { appData } from '../../data/data';
import './DynamicNavigation.css';

interface MenuItem {
  PageNameId: string;
  PageDescription: string;
  IsMenuPage: number;
  ParentPageNameId: string;
  MenuSequence: number;
}

interface DynamicNavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function DynamicNavigation({ currentPage, onPageChange }: DynamicNavigationProps) {
  const [anchorEls, setAnchorEls] = useState<{ [key: string]: HTMLElement | null }>({});

  const menuData: MenuItem[] = appData.menuData;

  // Get top-level menu items (no parent)
  const topLevelMenus = menuData
    .filter(item => !item.ParentPageNameId)
    .sort((a, b) => a.MenuSequence - b.MenuSequence);

  // Get child items for a parent
  const getChildItems = (parentId: string) => {
    return menuData
      .filter(item => item.ParentPageNameId === parentId)
      .sort((a, b) => a.MenuSequence - b.MenuSequence);
  };

  const handleClick = (event: React.MouseEvent<HTMLElement>, menuId: string) => {
    const children = getChildItems(menuId);
    if (children.length > 0) {
      setAnchorEls({ ...anchorEls, [menuId]: event.currentTarget });
    } else {
      onPageChange(menuId);
    }
  };

  const handleClose = (menuId: string) => {
    setAnchorEls({ ...anchorEls, [menuId]: null });
  };

  // Open submenu on hover-in
  const handleMouseEnter = (event: React.MouseEvent<HTMLElement>, menuId: string) => {
    const children = getChildItems(menuId);
    if (children.length > 0) {
      setAnchorEls({ ...anchorEls, [menuId]: event.currentTarget });
    }
  };

  // Close submenu on hover-out
  const handleMouseLeave = (menuId: string) => {
    setAnchorEls({ ...anchorEls, [menuId]: null });
  };

  const handleMenuItemClick = (pageId: string, parentId: string) => {
    onPageChange(pageId);
    // handleClose(parentId);
    handleMouseLeave(parentId);
  };

  return (
    <>
      <Box className="app-header">
        <Typography variant="h6" className="app-title">
          {appData.appTitle}
        </Typography>
      </Box>
      <AppBar position="sticky" className="dynamic-navigation">
        <Toolbar className="navigation-toolbar" disableGutters>
          <Box className="menu-container">
            {topLevelMenus.map((menu) => {
              const children = getChildItems(menu.PageNameId);
              const hasChildren = children.length > 0;
              const isOpen = Boolean(anchorEls[menu.PageNameId]);

              return (
                <Box key={menu.PageNameId} className="menu-item"
                  onMouseEnter={(e) => handleMouseEnter(e, menu.PageNameId)}
                  onMouseLeave={() => handleMouseLeave(menu.PageNameId)}>
                  <Button
                    className={`menu-button ${currentPage === menu.PageNameId ? 'active' : ''}`}
                    // onClick={(e) => handleClick(e, menu.PageNameId)}
                    // endIcon={hasChildren ? <KeyboardArrowDown /> : null}
                  >
                    {menu.PageNameId}
                  </Button>

                  {hasChildren && (
                    <Menu
                      anchorEl={anchorEls[menu.PageNameId]}
                      open={isOpen}
                      onClose={() => handleMouseLeave(menu.PageNameId)}
                      MenuListProps={{
                        className: 'dropdown-menu',
                        onMouseLeave: () => handleMouseLeave(menu.PageNameId), // Optional: close if mouse leaves menu itself
                      }}
                    >
                      {children.map((child) => (
                        <MenuItem
                          key={child.PageNameId}
                          onClick={() => handleMenuItemClick(child.PageNameId, menu.PageNameId)}
                          className="dropdown-item"
                        >
                          {child.PageNameId}
                        </MenuItem>
                      ))}
                    </Menu>
                  )}
                </Box>
              );
            })}
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}