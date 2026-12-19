'use client';

import React, { useState, useEffect } from 'react';
import { Copy, Check, Share2, List, BookOpen, ArrowUp } from 'lucide-react';
import BlogMidCallout from './BlogMidCallout';
import { BlogCategory } from '@/types';

interface RichArticleContentProps {
  content: string;
  excerpt?: string;
  title: string;
  category?: BlogCategory;
  postSlug?: string;
}

interface TocItem {
  id: string;
  text: string;
  level: number;
}

export default function RichArticleContent({
  content,
  excerpt,
  category,
  postSlug,
}: RichArticleContentProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTocId, setActiveTocId] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      const headings = Array.from(document.querySelectorAll('h2[id]'));
      for (const heading of headings) {
        const rect = heading.getBoundingClientRect();
        if (rect.top >= 0 && rect.top <= 250) {
          setActiveTocId(heading.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const copyArticleLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const tocItems: TocItem[] = [];
  content.split('\n').forEach((line) => {
    if (line.startsWith('## ') || line.startsWith('# ')) {
      const text = line.replace(/^#{1,2}\s+/, '').trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
      tocItems.push({ id, text, level: 2 });
    }
  });

  const formatInlineStyles = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|`.*?`)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} className="font-bold text-[var(--ink-primary)]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code
            key={index}
            className="px-1.5 py-0.5 rounded-[6px] bg-[var(--surface-subtle)] text-[var(--accent-purple)] font-mono-stats text-xs border border-[var(--border-sketch)]"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  const parseMarkdownToBlocks = (mdText: string) => {
    const rawBlocks: React.ReactElement[] = [];
    const lines = mdText.split('\n');
    let i = 0;
    let keyIndex = 0;

    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) {
        i++;
        continue;
      }

      if (line.startsWith('# ') || line.startsWith('## ')) {
        const text = line.replace(/^#{1,2}\s+/, '').trim();
        const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        rawBlocks.push(
          <h2
            id={id}
            key={`h2-${keyIndex++}`}
            className="text-xl sm:text-2xl font-bold text-[var(--ink-primary)] pt-6 pb-2.5 mt-8 border-b border-dashed border-[var(--border-sketch)] flex items-center gap-3 scroll-mt-24"
          >
            <span className="w-2 h-6 rounded-full bg-[var(--accent-purple)] inline-block shrink-0" />
            <span>{text}</span>
          </h2>
        );
        i++;
        continue;
      }

      if (line.startsWith('### ')) {
        const text = line.replace('### ', '').trim();
        rawBlocks.push(
          <h3 key={`h3-${keyIndex++}`} className="text-lg font-bold text-[var(--ink-primary)] mt-6 mb-2 flex items-center gap-2">
            <span className="w-1.5 h-4 rounded-full bg-[var(--accent-blue)] inline-block" />
            {text}
          </h3>
        );
        i++;
        continue;
      }

      if (line.startsWith('> ')) {
        const quoteLines: string[] = [];
        while (i < lines.length && lines[i].startsWith('> ')) {
          quoteLines.push(lines[i].replace('> ', '').trim());
          i++;
        }
        rawBlocks.push(
          <blockquote
            key={`quote-${keyIndex++}`}
            className="my-5 p-5 rounded-[8px] border-l-4 border-[var(--accent-amber)] bg-[var(--surface-paper)] border border-[var(--border-sketch)] text-[var(--ink-primary)] text-sm sm:text-base italic"
          >
            &ldquo;{quoteLines.join(' ')}&rdquo;
          </blockquote>
        );
        continue;
      }

      if (line.startsWith('```')) {
        const lang = line.replace('```', '').trim();
        i++;
        const codeLines: string[] = [];
        while (i < lines.length && !lines[i].startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        i++;
        rawBlocks.push(
          <div key={`code-${keyIndex++}`} className="my-5 rounded-[8px] bg-[#202124] border border-[var(--border-strong)] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 bg-[#2A2A2A] border-b border-[#3D4148] text-xs font-mono-stats text-[#C7CDD3]">
              <span className="text-[#F5B041]">{lang || 'code'}</span>
              <button
                type="button"
                onClick={() => navigator.clipboard.writeText(codeLines.join('\n'))}
                className="hover:text-white inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
              >
                <Copy size={12} /> Copy
              </button>
            </div>
            <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono-stats text-[#F5F5F3] leading-relaxed">
              <code>{codeLines.join('\n')}</code>
            </pre>
          </div>
        );
        continue;
      }

      if (line.includes('|') && lines[i + 1] && lines[i + 1].includes('|---')) {
        const tableHeader = line.split('|').filter(Boolean).map((s) => s.trim());
        i += 2;
        const tableRows: string[][] = [];
        while (i < lines.length && lines[i].includes('|')) {
          tableRows.push(lines[i].split('|').filter(Boolean).map((s) => s.trim()));
          i++;
        }
        rawBlocks.push(
          <div key={`table-${keyIndex++}`} className="my-5 overflow-x-auto border border-[var(--border-sketch)] rounded-[8px]">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[var(--surface-subtle)] text-[var(--ink-primary)] font-semibold border-b border-[var(--border-sketch)]">
                <tr>
                  {tableHeader.map((th, thIdx) => (
                    <th key={thIdx} className="py-3 px-4 font-mono-stats text-xs uppercase tracking-wider">
                      {th}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-sketch)]">
                {tableRows.map((row, rIdx) => (
                  <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[var(--surface-paper)]' : ''}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="py-3 px-4 text-[var(--ink-secondary)]">
                        {formatInlineStyles(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        continue;
      }

      if (line.startsWith('- ') || line.startsWith('* ')) {
        const listItems: string[] = [];
        while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
          listItems.push(lines[i].replace(/^[-*]\s+/, '').trim());
          i++;
        }
        rawBlocks.push(
          <ul key={`list-${keyIndex++}`} className="my-4 space-y-2 pl-2">
            {listItems.map((item, lIdx) => (
              <li key={lIdx} className="flex items-start gap-2.5 text-base text-[var(--ink-secondary)] leading-relaxed prose-measure">
                <span className="w-2 h-2 rounded-full bg-[var(--accent-teal)] mt-2.5 shrink-0" />
                <div>{formatInlineStyles(item)}</div>
              </li>
            ))}
          </ul>
        );
        continue;
      }

      rawBlocks.push(
        <p key={`p-${keyIndex++}`} className="my-4 text-base text-[var(--ink-secondary)] leading-relaxed prose-measure">
          {formatInlineStyles(line)}
        </p>
      );
      i++;
    }

    const effectiveCategory: BlogCategory = category || 'web_dev';
    if (rawBlocks.length >= 4) {
      const finalBlocks: React.ReactNode[] = [...rawBlocks];
      const h2Indices: number[] = [];
      rawBlocks.forEach((b, idx) => {
        if (b?.key && String(b.key).startsWith('h2-')) h2Indices.push(idx);
      });

      let insertIdx = -1;
      if (h2Indices.length >= 3) {
        insertIdx = h2Indices[Math.min(2, Math.floor(h2Indices.length / 2))];
      } else if (h2Indices.length === 2) {
        insertIdx = h2Indices[1];
      } else {
        const targetMid = Math.floor(rawBlocks.length * 0.45);
        for (let j = targetMid; j < rawBlocks.length; j++) {
          if (rawBlocks[j]?.key && String(rawBlocks[j].key).startsWith('p-')) {
            insertIdx = j + 1;
            break;
          }
        }
      }

      if (insertIdx > 0 && insertIdx <= finalBlocks.length) {
        finalBlocks.splice(
          insertIdx,
          0,
          <BlogMidCallout key="blog-mid-callout" category={effectiveCategory} postSlug={postSlug} />
        );
      }
      return finalBlocks;
    }

    return rawBlocks;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 space-y-6">
        {excerpt && (
          <div className="sketch-offset-box p-6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono-stats font-bold text-[var(--accent-purple)] uppercase tracking-wider">
              <BookOpen size={14} /> Executive Summary
            </div>
            <p className="text-base text-[var(--ink-primary)] leading-relaxed prose-measure">
              {excerpt}
            </p>
          </div>
        )}

        <div className="sketch-card p-6 sm:p-9 space-y-1">
          {parseMarkdownToBlocks(content)}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 p-4 sketch-card">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono-stats font-semibold text-[var(--ink-muted)]">Share Guide:</span>
            <button
              type="button"
              onClick={copyArticleLink}
              className="px-3.5 py-2 rounded-[8px] bg-[var(--surface-paper)] border border-[var(--border-sketch)] text-xs font-mono-stats font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors inline-flex items-center gap-2 cursor-pointer"
            >
              {copiedLink ? <Check size={14} className="text-[var(--accent-teal)]" /> : <Share2 size={14} />}
              <span>{copiedLink ? 'Link Copied' : 'Copy Link'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-xs font-mono-stats font-semibold text-[var(--accent-purple)] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      {tocItems.length > 0 && (
        <aside className="lg:col-span-4 sticky top-24 hidden lg:block">
          <div className="p-6 sketch-card space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-dashed border-[var(--border-sketch)]">
              <List size={15} className="text-[var(--accent-purple)]" />
              <h4 className="font-mono-stats font-bold text-xs uppercase tracking-wider text-[var(--ink-primary)]">
                Outline
              </h4>
            </div>

            <nav className="space-y-1.5 text-xs font-mono-stats">
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`block py-2 px-3 rounded-[8px] transition-colors leading-snug ${
                    activeTocId === item.id
                      ? 'bg-[var(--surface-subtle)] text-[var(--accent-purple)] font-bold border border-[var(--border-sketch)]'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  {item.text}
                </a>
              ))}
            </nav>
          </div>
        </aside>
      )}
    </div>
  );
}
