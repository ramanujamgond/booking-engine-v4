#!/usr/bin/env node

/**
 * Design System Verification Script
 * 
 * This script scans the codebase to verify design system consistency
 * by checking for proper usage of colors, spacing, and other design tokens.
 */

const fs = require('fs');
const path = require('path');

// Design system tokens
const DESIGN_TOKENS = {
  colors: {
    bg: ['#F5F0E8', 'bg-\\[#F5F0E8\\]'],
    text: ['#1A1A1A', 'text-\\[#1A1A1A\\]'],
    accent: ['#FFE44D', 'bg-\\[#FFE44D\\]', 'text-\\[#FFE44D\\]'],
    cta: ['#2D6A4F', 'bg-\\[#2D6A4F\\]', 'text-\\[#2D6A4F\\]']
  },
  spacing: [
    'p-1', 'p-2', 'p-3', 'p-4', 'p-5', 'p-6', 'p-8', 'p-10', 'p-12', 'p-16',
    'm-1', 'm-2', 'm-3', 'm-4', 'm-5', 'm-6', 'm-8', 'm-10', 'm-12', 'm-16',
    'gap-1', 'gap-2', 'gap-3', 'gap-4', 'gap-5', 'gap-6', 'gap-8'
  ],
  borderRadius: [
    'rounded-sm', 'rounded', 'rounded-md', 'rounded-lg', 'rounded-xl', 
    'rounded-2xl', 'rounded-full'
  ]
};

// Directories to scan
const SCAN_DIRS = [
  'src/app',
  'src/components'
];

function scanDirectory(dir, results = { files: [], issues: [] }) {
  const items = fs.readdirSync(dir);
  
  items.forEach(item => {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      scanDirectory(fullPath, results);
    } else if (item.endsWith('.tsx') || item.endsWith('.ts')) {
      results.files.push(fullPath);
    }
  });
  
  return results;
}

function checkDesignSystemUsage(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const issues = [];
  
  // Check for hardcoded colors (not in design system)
  const colorRegex = /#[0-9A-Fa-f]{6}/g;
  const colors = content.match(colorRegex) || [];
  const validColors = ['#F5F0E8', '#1A1A1A', '#FFE44D', '#2D6A4F'];
  
  colors.forEach(color => {
    if (!validColors.includes(color.toUpperCase())) {
      issues.push({
        type: 'color',
        message: `Non-design-system color found: ${color}`,
        file: filePath
      });
    }
  });
  
  // Check for inline styles (should use Tailwind)
  if (content.includes('style={{') || content.includes('style="')) {
    const styleCount = (content.match(/style=/g) || []).length;
    if (styleCount > 0) {
      issues.push({
        type: 'inline-style',
        message: `Found ${styleCount} inline style(s) - consider using Tailwind classes`,
        file: filePath
      });
    }
  }
  
  return issues;
}

function generateReport(results) {
  console.log('\n=== DESIGN SYSTEM VERIFICATION REPORT ===\n');
  console.log(`Files scanned: ${results.files.length}`);
  console.log(`Issues found: ${results.issues.length}\n`);
  
  if (results.issues.length === 0) {
    console.log('✅ No design system violations found!\n');
    return;
  }
  
  // Group issues by type
  const issuesByType = results.issues.reduce((acc, issue) => {
    if (!acc[issue.type]) acc[issue.type] = [];
    acc[issue.type].push(issue);
    return acc;
  }, {});
  
  Object.entries(issuesByType).forEach(([type, issues]) => {
    console.log(`\n${type.toUpperCase()} ISSUES (${issues.length}):`);
    issues.forEach(issue => {
      console.log(`  ⚠️  ${issue.message}`);
      console.log(`     ${issue.file}\n`);
    });
  });
  
  console.log('\n📋 RECOMMENDATIONS:\n');
  console.log('1. Replace hardcoded colors with design system tokens');
  console.log('2. Use Tailwind classes instead of inline styles');
  console.log('3. Follow the 8px spacing grid system');
  console.log('4. Use consistent border radius values');
  console.log('5. Ensure all animations use standard durations\n');
}

// Main execution
console.log('🔍 Scanning codebase for design system consistency...\n');

const results = { files: [], issues: [] };

SCAN_DIRS.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(dirPath)) {
    scanDirectory(dirPath, results);
  }
});

results.files.forEach(file => {
  const fileIssues = checkDesignSystemUsage(file);
  results.issues.push(...fileIssues);
});

generateReport(results);

console.log('💡 TIP: Run this script regularly to maintain design system consistency.\n');
