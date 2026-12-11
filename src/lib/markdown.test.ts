import { describe, expect, it } from 'vitest'

import { createMarkdown, renderMarkdown } from '@/lib/markdown'

describe('markdown — base behaviour', () => {
  it('creates a fresh renderer instance', () => {
    const markdown = createMarkdown()
    expect(markdown.render('Hello there.')).toContain('<p>Hello there.</p>')
  })

  it('renders paragraphs', () => {
    const html = renderMarkdown('Hello there.')
    expect(html).toContain('<p>Hello there.</p>')
  })

  it('renders ordered lists', () => {
    const html = renderMarkdown('1. one\n2. two')
    expect(html).toContain('<ol>')
    expect(html).toContain('<li>one</li>')
  })

  it('autolinks URLs', () => {
    const html = renderMarkdown('See https://example.com for details.')
    expect(html).toContain('<a href="https://example.com"')
  })

  it('opens external links in a new tab', () => {
    const html = renderMarkdown('[link](https://example.com)')
    expect(html).toContain('target="_blank"')
    expect(html).toContain('rel="noopener noreferrer"')
  })
})

describe('markdown — prompt container', () => {
  it('renders prompt block with label, body, save button, and copy button', () => {
    const html = renderMarkdown(
      ['::: prompt Paste this prompt and hit Enter', 'I am a [your job title].', ':::'].join('\n'),
    )
    expect(html).toContain('data-block="prompt"')
    expect(html).toContain('<header class="block-label">Paste this prompt and hit Enter</header>')
    expect(html).toContain('<div class="block-body">')
    expect(html).toContain('class="block-save"')
    expect(html).toContain('class="block-copy"')
    expect(html).toContain('class="placeholder"')
    expect(html).toContain('data-placeholder-key="your job title"')
    expect(html).toContain('data-placeholder-label="your job title"')
  })

  it('renders followup block with copy button', () => {
    const html = renderMarkdown(
      ['::: followup Follow up with this', 'Now write it.', ':::'].join('\n'),
    )
    expect(html).toContain('data-block="followup"')
    expect(html).toContain('class="block-save"')
    expect(html).toContain('class="block-copy"')
  })
})

describe('markdown — takeaway / note / bonus', () => {
  it('takeaway renders with a default label and without a copy button', () => {
    const html = renderMarkdown(['::: takeaway', 'Context beats instruction.', ':::'].join('\n'))
    expect(html).toContain('data-block="takeaway"')
    expect(html).toContain('<header class="block-label">Key takeaway</header>')
    expect(html).toContain('Context beats instruction.')
    expect(html).not.toContain('class="block-copy"')
  })

  it('note renders branching aside content', () => {
    const html = renderMarkdown(['::: note Heads up', 'Remember to commit.', ':::'].join('\n'))
    expect(html).toContain('data-block="note"')
    expect(html).toContain('<header class="block-label">Heads up</header>')
  })

  it('bonus renders optional aside', () => {
    const html = renderMarkdown(
      ['::: bonus Take this further', 'Try it on a real repo.', ':::'].join('\n'),
    )
    expect(html).toContain('data-block="bonus"')
    expect(html).toContain('Try it on a real repo.')
  })
})

describe('markdown — tab divider', () => {
  it('renders ::: tab as a single-line divider with the label', () => {
    const html = renderMarkdown('::: tab Tab 1')
    expect(html).toContain('data-block="tab"')
    expect(html).toContain('role="separator"')
    expect(html).toContain('Tab 1</div>')
    // Should not introduce an opening container that swallows following content
    expect(html).not.toContain('<aside class="block-tab"')
  })

  it('does not consume content after the divider', () => {
    const html = renderMarkdown(['::: tab Tab 1', '', 'Some prose follows here.'].join('\n'))
    expect(html).toContain('<p>Some prose follows here.</p>')
  })
})

describe('markdown — screenshot directive', () => {
  it('renders a registered screenshot with alt text and caption', () => {
    const html = renderMarkdown('::: screenshot developer/archived-task-failing-test')
    expect(html).toContain('class="content-screenshot"')
    expect(html).toContain('data-screenshot="developer/archived-task-failing-test"')
    expect(html).toContain('src="/screenshots/developer/archived-task-failing-test.png"')
    expect(html).toContain(
      'alt="The archived-task test fails with actual count 2 and expected count 1. Two tests pass."',
    )
    expect(html).toContain('width="1440" height="382"')
    expect(html).toContain('href="/screenshots/developer/archived-task-failing-test.png"')
    expect(html).toContain('<figcaption>')
  })

  it('renders an author-visible error for unknown screenshots', () => {
    const html = renderMarkdown('::: screenshot shared/not-real')
    expect(html).toContain('data-error="unknown screenshot"')
    expect(html).toContain('Unknown screenshot: shared/not-real')
  })
})

describe('markdown — inline placeholders', () => {
  it('renders `[lowercase placeholder]` as editable buttons', () => {
    const html = renderMarkdown('Tell me about [your job title].')
    expect(html).toContain('<button type="button" class="placeholder"')
    expect(html).toContain('data-placeholder-key="your job title"')
    expect(html).toContain('aria-label="Add value for [your job title]"')
    expect(html).toContain('[your job title]</button>')
  })

  it('does not highlight capitalised brackets', () => {
    const html = renderMarkdown('See section [Appendix A].')
    expect(html).not.toContain('class="placeholder"')
  })

  it('does not interfere with markdown links', () => {
    const html = renderMarkdown('[click here](https://example.com)')
    expect(html).toContain('<a href="https://example.com"')
    expect(html).toContain('>click here</a>')
    expect(html).not.toContain('class="placeholder"')
  })

  it('renders a relative download link alongside an editable placeholder', () => {
    const html = renderMarkdown(
      'Open the [practice task list](/practice/developer-task-list.zip) and record [test result].',
    )
    expect(html).toContain('<a href="/practice/developer-task-list.zip">practice task list</a>')
    expect(html).toContain('data-placeholder-key="test result"')
    expect(html).not.toContain('data-placeholder-key="practice task list"')
  })

  it('escapes html in placeholder content', () => {
    const html = renderMarkdown('[your <bad> input]')
    // The match is lowercase-only and stops at `<`, so this should fall
    // back to literal text rather than being treated as a placeholder.
    expect(html).not.toContain('<bad>')
  })

  it('normalizes placeholder keys while preserving labels', () => {
    const html = renderMarkdown('[your   job title]')
    expect(html).toContain('data-placeholder-key="your job title"')
    expect(html).toContain('data-placeholder-label="your   job title"')
  })
})

describe('markdown — full sample day', () => {
  it('lifts the opening paragraph and takeaway into reading order while retaining the exercise', () => {
    const page = document.createElement('article')
    page.innerHTML = renderMarkdown(
      [
        'Start with the practice file.',
        '',
        '### Run the check',
        '',
        '1. Read the result.',
        '',
        '::: takeaway',
        'Keep the **evidence**.',
        ':::',
        '',
        '::: followup Check the result',
        'Explain [result].',
        ':::',
      ].join('\n'),
    )

    expect(page.querySelector('.lesson-intro')?.textContent.trim()).toBe(
      'Start with the practice file.',
    )
    const spread = page.querySelector('.lesson-spread')
    expect(spread?.firstElementChild?.getAttribute('data-block')).toBe('takeaway')
    expect(spread?.querySelector('.block-takeaway strong')?.textContent).toBe('evidence')
    const exercise = spread?.querySelector('.lesson-exercise')
    expect(exercise?.firstElementChild?.textContent).toBe('Run the check')
    expect(exercise?.querySelector('li')?.textContent).toBe('Read the result.')
    expect(exercise?.querySelector('.block-followup .placeholder')).toBeTruthy()
    expect(page.querySelectorAll('.block-takeaway')).toHaveLength(1)
  })

  it('renders a complete day fixture without throwing', () => {
    const sample = [
      'This week is about prompting.',
      '',
      '1. Open two browser tabs.',
      '2. Pick the model.',
      '',
      '::: tab Tab 1',
      '',
      '::: prompt Paste this prompt and hit Enter',
      'I am a [your job title].',
      ':::',
      '',
      '::: tab Tab 2',
      '',
      '::: prompt Paste this prompt and hit Enter',
      'I am a [your job title]. Define quality first.',
      ':::',
      '',
      '::: screenshot developer/archived-task-failing-test',
      '',
      '::: followup Follow up with this',
      'Now produce the work.',
      ':::',
      '',
      "You're done for the day. Tomorrow: context.",
      '',
      '::: takeaway',
      'Quality bars improve results.',
      ':::',
    ].join('\n')

    const html = renderMarkdown(sample)
    expect(html).toContain('data-block="prompt"')
    expect(html).toContain('data-block="followup"')
    expect(html).toContain('data-block="takeaway"')
    expect(html).toContain('data-block="tab"')
    expect(html).toContain('class="content-screenshot"')
    expect(html).toContain('class="placeholder"')
  })
})
