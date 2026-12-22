import useNavigationStore from '@/hooks/store/useNavigationStore';
import { prefetchUrl, redirectToUrl } from '@/utils/route';
import { Box, Collapse, Group, Menu, Tooltip, UnstyledButton, rem } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import classes from './css/NavbarLinksGroup.module.css';

export default function NavbarLinksGroup({
  item,
  compact = false,
  horizontal = false,
  workloomExpanded = false,
}) {
  const { toggle, active, closeMobile } = useNavigationStore();
  const hasLinks = Array.isArray(item.links);

  const itemClick = () => {
    if (hasLinks) {
      toggle(item.label);
    } else {
      active(item.label, false);
      closeMobile();
      redirectToUrl(item.link);
    }
  };

  const subItemClick = subItem => {
    active(subItem.label, true);
    closeMobile();
    redirectToUrl(subItem.link);
  };

  if (compact) {
    if (hasLinks) {
      const visibleLinks = item.links.filter(l => l.visible);
      return (
        <Menu
          position={horizontal ? 'bottom-start' : 'right-start'}
          offset={10}
          withArrow
          shadow='md'
          width={200}
        >
          <Tooltip
            label={item.label}
            position={horizontal ? 'bottom' : 'right'}
          >
            <Menu.Target>
              <UnstyledButton
                className={`${classes.railItem} ${item.active ? classes.railItemActive : ''}`}
                aria-label={item.label}
              >
                <item.icon
                  size={20}
                  stroke={1.6}
                />
              </UnstyledButton>
            </Menu.Target>
          </Tooltip>
          <Menu.Dropdown>
            <Menu.Label>{item.label}</Menu.Label>
            {visibleLinks.map(subItem => (
              <Menu.Item
                key={subItem.label}
                onMouseEnter={() => prefetchUrl(subItem.link)}
                onClick={() => subItemClick(subItem)}
                fw={subItem.active ? 600 : 400}
                bg={subItem.active ? 'var(--wl-stone-100)' : undefined}
              >
                {subItem.label}
              </Menu.Item>
            ))}
          </Menu.Dropdown>
        </Menu>
      );
    }

    return (
      <Tooltip
        label={item.label}
        position={horizontal ? 'bottom' : 'right'}
      >
        <UnstyledButton
          onClick={itemClick}
          onMouseEnter={() => item.link && prefetchUrl(item.link)}
          onFocus={() => item.link && prefetchUrl(item.link)}
          className={`${classes.railItem} ${item.active ? classes.railItemActive : ''}`}
          aria-label={item.label}
        >
          <item.icon
            size={20}
            stroke={1.6}
          />
        </UnstyledButton>
      </Tooltip>
    );
  }

  if (workloomExpanded) {
    return (
      <>
        <UnstyledButton
          onClick={itemClick}
          onMouseEnter={() => item.link && prefetchUrl(item.link)}
          onFocus={() => item.link && prefetchUrl(item.link)}
          className={`${classes.wlExpandedControl} ${item.active ? classes.wlExpandedActive : ''}`}
        >
          <Group
            justify='space-between'
            gap={0}
            wrap='nowrap'
          >
            <Group
              gap={12}
              wrap='nowrap'
            >
              <item.icon
                size={19}
                stroke={1.6}
              />
              <span>{item.label}</span>
            </Group>
            {hasLinks && (
              <IconChevronRight
                className={classes.chevron}
                stroke={1.6}
                style={{
                  width: rem(15),
                  height: rem(15),
                  transform: item.opened ? 'rotate(90deg)' : 'none',
                }}
              />
            )}
          </Group>
        </UnstyledButton>
        {hasLinks && (
          <Collapse expanded={item.opened}>
            {item.links
              .filter(l => l.visible)
              .map(subItem => (
                <UnstyledButton
                  key={subItem.label}
                  className={`${classes.wlExpandedLink} ${
                    subItem.active ? classes.wlExpandedSubActive : ''
                  }`}
                  onMouseEnter={() => prefetchUrl(subItem.link)}
                  onFocus={() => prefetchUrl(subItem.link)}
                  onClick={() => subItemClick(subItem)}
                >
                  {subItem.label}
                </UnstyledButton>
              ))}
          </Collapse>
        )}
      </>
    );
  }

  return (
    <>
      <UnstyledButton
        onClick={itemClick}
        onMouseEnter={() => item.link && prefetchUrl(item.link)}
        onFocus={() => item.link && prefetchUrl(item.link)}
        className={`${classes.control} ${item.active ? classes.active : ''}`}
      >
        <Group
          justify='space-between'
          gap={0}
        >
          <Box style={{ display: 'flex', alignItems: 'center' }}>
            <item.icon
              className={classes.linkIcon}
              stroke={1.5}
            />
            <Box ml='md'>{item.label}</Box>
          </Box>
          {hasLinks && (
            <IconChevronRight
              className={classes.chevron}
              stroke={1.5}
              style={{
                width: rem(16),
                height: rem(16),
                transform: item.opened ? 'rotate(-90deg)' : 'none',
              }}
            />
          )}
        </Group>
      </UnstyledButton>
      {hasLinks ? (
        <Collapse expanded={item.opened}>
          {(hasLinks ? item.links.filter(l => l.visible) : []).map(item => (
            <UnstyledButton
              key={item.label}
              className={`${classes.link} ${item.active ? classes.active : ''}`}
              onMouseEnter={() => prefetchUrl(item.link)}
              onFocus={() => prefetchUrl(item.link)}
              onClick={() => subItemClick(item)}
            >
              {item.label}
            </UnstyledButton>
          ))}
        </Collapse>
      ) : null}
    </>
  );
}
