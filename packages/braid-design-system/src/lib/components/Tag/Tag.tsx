import assert from 'assert';

import type { FC, ReactElement } from 'react';

import type { Space } from '../../css/atoms/atoms';
import type { UseIconProps } from '../../hooks/useIcon';
import { Box } from '../Box/Box';
import { ButtonOverlays, useButtonStyles } from '../Button/Button';
import type { ButtonIconProps } from '../ButtonIcon/ButtonIcon';
import { type TextProps, Text } from '../Text/Text';
import { TooltipRenderer } from '../TooltipRenderer/TooltipRenderer';
import { IconAdd, IconClear } from '../icons';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

export const tagSizes = ['small', 'standard'] as const;

type CommonProps = {
  children: string;
  size?: (typeof tagSizes)[number];
  data?: DataAttributeMap;
  id?: string;
  icon?: TextProps['icon'];
};

interface AddableTag extends CommonProps {
  onAdd: ButtonIconProps['onClick'];
  addLabel: string;
  onClear?: never;
  clearLabel?: never;
  onToggle?: never;
  toggleLabel?: never;
  pressed?: never;
}
interface ClearableTag extends CommonProps {
  onClear: ButtonIconProps['onClick'];
  clearLabel: string;
  onAdd?: never;
  addLabel?: never;
  onToggle?: never;
  toggleLabel?: never;
  pressed?: never;
}
interface ToggleableTag extends CommonProps {
  onToggle: ButtonIconProps['onClick'];
  toggleLabel: string;
  pressed: boolean;
  onAdd?: never;
  addLabel?: never;
  onClear?: never;
  clearLabel?: never;
}
interface BaseTag extends CommonProps {
  onClear?: never;
  clearLabel?: never;
  onAdd?: never;
  addLabel?: never;
  onToggle?: never;
  toggleLabel?: never;
  pressed?: never;
}

export type TagProps = ClearableTag | AddableTag | ToggleableTag | BaseTag;

const paddingXForSize: Record<NonNullable<TagProps['size']>, Space> = {
  small: 'xsmall',
  standard: 'small',
};

interface TagAction {
  label: string;
  onClick: ButtonIconProps['onClick'];
  // Trailing icon, e.g. add or clear
  icon?: ReactElement<UseIconProps>;
  // Solid button when true, otherwise a ghost (keylined) button
  solid: boolean;
  // Only set for toggleable tags
  pressed?: boolean;
}

export const Tag: FC<TagProps> = ({
  size = 'standard',
  data,
  id,
  icon,
  children,
  ...restProps
}) => {
  assert(
    typeof children === 'undefined' || typeof children === 'string',
    'Tag may only contain a string',
  );

  assert(
    !icon || icon.props.size === undefined || icon.props.tone === undefined,
    "Icons cannot set the 'size' or 'tone' prop when passed to a Tag component",
  );

  const clearable = 'onClear' in restProps && restProps.onClear;
  const addable = 'onAdd' in restProps && restProps.onAdd;
  const toggleable = 'onToggle' in restProps && restProps.onToggle;

  let action: TagAction | undefined;

  if (clearable) {
    action = {
      label: restProps.clearLabel,
      onClick: restProps.onClear,
      icon: <IconClear />,
      solid: false,
    };
  } else if (addable) {
    action = {
      label: restProps.addLabel,
      onClick: restProps.onAdd,
      icon: <IconAdd />,
      solid: false,
    };
  } else if (toggleable) {
    const pressed = restProps.pressed;

    action = {
      label: restProps.toggleLabel,
      onClick: restProps.onToggle,
      solid: pressed,
      pressed,
    };
  }

  const variant = action?.solid ? 'solid' : 'transparent';
  const { root, content } = useButtonStyles({
    variant,
    tone: 'neutral',
    size,
    radius: 'full',
  });

  if (!action) {
    return (
      <Box
        id={id}
        display="flex"
        alignItems="center"
        background="neutralLight"
        paddingY="xxsmall"
        paddingX={paddingXForSize[size]}
        borderRadius="full"
        title={children}
        maxWidth="content"
        {...buildDataAttributes({ data, validateRestProps: restProps })}
      >
        <Text size={size} baseline={false} maxLines={1}>
          {icon} {children}
        </Text>
      </Box>
    );
  }

  return (
    <TooltipRenderer tooltip={<Text size="small">{action.label}</Text>}>
      {({ triggerProps: { ref: triggerRef, tabIndex } }) => (
        <Box
          component="button"
          ref={triggerRef}
          tabIndex={tabIndex}
          type="button"
          id={id}
          maxWidth="content"
          aria-label={action.label}
          aria-pressed={action.pressed}
          onClick={action.onClick}
          {...root}
          {...buildDataAttributes({ data, validateRestProps: restProps })}
        >
          <Box
            {...content}
            gap="xxsmall"
            paddingY="xxsmall"
            paddingX={paddingXForSize[size]}
          >
            <ButtonOverlays variant={variant} tone="neutral" radius="full" />
            {!action.solid && (
              <Box
                component="span"
                boxShadow="borderField"
                borderRadius="full"
                position="absolute"
                inset={0}
                pointerEvents="none"
              />
            )}
            <Box component="span" position="relative" overflow="hidden">
              <Text size={size} baseline={false} maxLines={1}>
                {icon} {children}
              </Text>
            </Box>
            {action.icon ? (
              <Box component="span" position="relative" flexShrink={0}>
                <Text size={size} baseline={false}>
                  {action.icon}
                </Text>
              </Box>
            ) : null}
          </Box>
        </Box>
      )}
    </TooltipRenderer>
  );
};
