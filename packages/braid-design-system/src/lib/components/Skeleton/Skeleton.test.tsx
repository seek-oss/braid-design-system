import { render } from '@testing-library/react';

import { Badge, Box, Button, Heading, List, Rating, Skeleton, Text } from '..';
import { BraidTestProvider } from '../../../test';
import { IconLocation } from '../icons';

import * as styles from './Skeleton.css';

describe('Skeleton', () => {
  it('should announce a labelled wrapper politely as a status', () => {
    const { getByRole, queryByRole } = render(
      <BraidTestProvider>
        <Skeleton aria-label="Loading">
          <Text>Hello</Text>
        </Skeleton>
      </BraidTestProvider>,
    );

    const status = getByRole('status', { name: 'Loading' });
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveAttribute('aria-busy', 'true');
    expect(queryByRole('alert')).not.toBeInTheDocument();
  });

  it('should apply data attributes to the wrapper', () => {
    const { getByTestId } = render(
      <BraidTestProvider>
        <Skeleton data={{ testid: 'skeleton-1' }}>
          <Text>Hello</Text>
        </Skeleton>
      </BraidTestProvider>,
    );
    expect(getByTestId('skeleton-1')).toBeInTheDocument();
  });

  it('should paint wired leaves when loading', () => {
    const { getByText, rerender } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Text>Hello</Text>
        </Skeleton>
      </BraidTestProvider>,
    );

    const text = getByText('Hello');
    expect(text.closest('[aria-hidden="true"]')).toBeInTheDocument();

    rerender(
      <BraidTestProvider>
        <Skeleton loading={false}>
          <Text>Hello</Text>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(getByText('Hello').closest('[aria-hidden="true"]')).toBeNull();
  });

  it('should paint a bone over a text icon', () => {
    const { getByText } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Text icon={<IconLocation />}>Melbourne</Text>
        </Skeleton>
      </BraidTestProvider>,
    );

    const text = getByText('Melbourne');
    const iconBone = text
      .closest('[aria-hidden="true"]')
      ?.querySelector(`.${styles.iconBone}`);

    expect(iconBone).toBeInTheDocument();
    expect(iconBone).toHaveClass(styles.shimmer);
    expect(iconBone).not.toBe(text);
  });

  it('should size text and heading bones to their content', () => {
    const { getByText } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Text>Hi</Text>
          <Heading level="4">Title</Heading>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(
      getByText('Hi').closest(`.${styles.fitContent}`),
    ).toBeInTheDocument();
    expect(getByText('Hi')).toHaveClass(styles.lineFill);
    expect(
      getByText('Title').closest(`.${styles.fitContent}`),
    ).toBeInTheDocument();
    expect(getByText('Title')).toHaveClass(styles.lineFill);
  });

  it('should paint a default-width bar for empty text and heading', () => {
    const { container } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Heading level="4">{undefined}</Heading>
          <Text>{undefined}</Text>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(container.querySelectorAll(`.${styles.emptyCopy}`)).toHaveLength(2);
    expect(container.querySelectorAll(`.${styles.lineFill}`)).toHaveLength(2);
  });

  it('should paint three default rows for an empty list', () => {
    const { container } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <List>
            {[].map((item) => (
              <Text key={item}>{item}</Text>
            ))}
          </List>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(container.querySelectorAll('li')).toHaveLength(3);
    expect(
      container.querySelectorAll(`.${styles.emptyCopy}`).length,
    ).toBeGreaterThanOrEqual(3);
  });

  it('should not add default rows when the list already has items', () => {
    const { container } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <List>
            <Text>One</Text>
            <Text>Two</Text>
          </List>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(container.querySelectorAll('li')).toHaveLength(2);
  });

  it('should size a rating bone to the control', () => {
    const { getByLabelText } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Rating rating={4.5} />
        </Skeleton>
      </BraidTestProvider>,
    );

    const stars = getByLabelText('4.5 out of 5');
    expect(stars.closest('[aria-hidden="true"]')).toBeInTheDocument();
    expect(stars.closest(`.${styles.fitContent}`)).toBeInTheDocument();
  });

  it('should size a badge bone to its label', () => {
    const { getByText } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Badge>New</Badge>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(
      getByText('New').closest(`.${styles.fitContent}`),
    ).toBeInTheDocument();
  });

  it('should not skeleton nested leaves inside a painted Button', () => {
    const { getByRole } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Button>Save</Button>
        </Skeleton>
      </BraidTestProvider>,
    );

    const button = getByRole('button', { hidden: true });
    expect(button).toHaveAttribute('aria-hidden', 'true');
    expect(button).toBeDisabled();
  });

  it('should only blend bones into tinted surfaces', () => {
    const { getByText } = render(
      <BraidTestProvider>
        <Skeleton loading>
          <Box background="surface">
            <Text>Plain</Text>
          </Box>
          <Box background="neutralLight">
            <Text>Tinted</Text>
          </Box>
        </Skeleton>
      </BraidTestProvider>,
    );

    expect(getByText('Plain')).not.toHaveClass(styles.blendOnLight);
    expect(getByText('Tinted')).toHaveClass(styles.blendOnLight);
  });

  it('should delay visibility on the wrapper without dropping the shimmer', () => {
    const { getByTestId } = render(
      <BraidTestProvider>
        <Skeleton delayVisibility data={{ testid: 'delayed' }}>
          <Heading level="4">Title</Heading>
        </Skeleton>
      </BraidTestProvider>,
    );

    const wrapper = getByTestId('delayed');
    expect(wrapper).toHaveClass(styles.delayVisibility);
    expect(wrapper.querySelector(`.${styles.lineFill}`)).toBeInTheDocument();
  });

  it('should apply the shimmer class to a custom box', () => {
    const { getByTestId } = render(
      <BraidTestProvider>
        <Box
          background="shimmer"
          data={{ testid: 'custom-bone' }}
          style={{ height: 80 }}
        />
      </BraidTestProvider>,
    );

    expect(getByTestId('custom-bone')).toHaveClass(styles.shimmer);
  });
});
