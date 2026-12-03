import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToStaticMarkup } from 'react-dom/server';

import { IconTag, Tag } from '..';
import { BraidTestProvider } from '../../../test';

describe('Tag', () => {
  it('should render valid html structure', () => {
    expect(
      renderToStaticMarkup(
        <BraidTestProvider>
          <Tag>Tag</Tag>
          <Tag size="small" icon={<IconTag />}>
            Tag
          </Tag>
          <Tag onAdd={() => {}} addLabel="Add Tag">
            Tag
          </Tag>
          <Tag onClear={() => {}} clearLabel="Clear Tag" icon={<IconTag />}>
            Tag
          </Tag>
          <Tag onToggle={() => {}} toggleLabel="Select Tag" toggled={false}>
            Tag
          </Tag>
          <Tag onToggle={() => {}} toggleLabel="Deselect Tag" toggled={true}>
            Tag
          </Tag>
        </BraidTestProvider>,
      ),
    ).toHTMLValidate({
      extends: ['html-validate:recommended'],
    });
  });

  it('should render a non-interactive tag by default', () => {
    const { getByText, queryByRole } = render(
      <BraidTestProvider>
        <Tag>Static</Tag>
      </BraidTestProvider>,
    );

    expect(getByText('Static')).toBeInTheDocument();
    expect(queryByRole('button')).toBeNull();
  });

  it('should render an addable tag as a button and fire onAdd', async () => {
    const onAdd = vi.fn();

    const { getByRole } = render(
      <BraidTestProvider>
        <Tag onAdd={onAdd} addLabel="Add JavaScript">
          JavaScript
        </Tag>
      </BraidTestProvider>,
    );

    const button = getByRole('button', { name: 'Add JavaScript' });
    expect(button).toHaveTextContent('JavaScript');
    expect(button).not.toHaveAttribute('aria-pressed');

    await userEvent.click(button);
    expect(onAdd).toHaveBeenCalledOnce();
  });

  it('should render a clearable tag as a button and fire onClear', async () => {
    const onClear = vi.fn();

    const { getByRole } = render(
      <BraidTestProvider>
        <Tag onClear={onClear} clearLabel="Clear JavaScript">
          JavaScript
        </Tag>
      </BraidTestProvider>,
    );

    const button = getByRole('button', { name: 'Clear JavaScript' });
    expect(button).toHaveTextContent('JavaScript');
    expect(button).not.toHaveAttribute('aria-pressed');

    await userEvent.click(button);
    expect(onClear).toHaveBeenCalledOnce();
  });

  it('should render a toggleable tag with aria-pressed and fire onToggle', async () => {
    const onToggle = vi.fn();

    const { getByRole, rerender } = render(
      <BraidTestProvider>
        <Tag onToggle={onToggle} toggleLabel="Select Remote" toggled={false}>
          Remote
        </Tag>
      </BraidTestProvider>,
    );

    const button = getByRole('button', { name: 'Select Remote' });
    expect(button).toHaveTextContent('Remote');
    expect(button).toHaveAttribute('aria-pressed', 'false');

    await userEvent.click(button);
    expect(onToggle).toHaveBeenCalledOnce();

    rerender(
      <BraidTestProvider>
        <Tag onToggle={onToggle} toggleLabel="Deselect Remote" toggled={true}>
          Remote
        </Tag>
      </BraidTestProvider>,
    );

    const toggledButton = getByRole('button', { name: 'Deselect Remote' });
    expect(toggledButton).toHaveAttribute('aria-pressed', 'true');
  });

  it('should render a leading icon when provided', () => {
    const { container } = render(
      <BraidTestProvider>
        <Tag icon={<IconTag />}>Tagged</Tag>
      </BraidTestProvider>,
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('should set the title attribute only on non-interactive tags', () => {
    const { getByTitle, queryByTitle } = render(
      <BraidTestProvider>
        <Tag>Static Tag</Tag>
        <Tag onToggle={() => {}} toggleLabel="Toggle Tag" toggled={false}>
          Interactive Tag
        </Tag>
      </BraidTestProvider>,
    );

    expect(getByTitle('Static Tag')).toBeInTheDocument();
    expect(queryByTitle('Interactive Tag')).toBeNull();
  });
});
