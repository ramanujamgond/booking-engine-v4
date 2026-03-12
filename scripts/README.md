# Testing Scripts

This directory contains helper scripts for visual testing and design system verification.

## Available Scripts

### 1. Visual Testing Helper (`visual-test.js`)

Displays all 12 concept screens with their URLs, breakpoints to test, and design system checklist.

**Usage:**
```bash
npm run test:visual
# or
node scripts/visual-test.js
```

**What it does:**
- Lists all 12 screens with URLs
- Shows breakpoints to test
- Displays design system reference
- Provides testing instructions

### 2. Design System Verification (`verify-design-system.js`)

Scans the codebase for design system consistency violations.

**Usage:**
```bash
npm run test:design-system
# or
node scripts/verify-design-system.js
```

**What it checks:**
- Hardcoded colors not in design system
- Inline styles (should use Tailwind)
- Design system token usage
- Component consistency

## Testing Workflow

1. **Start development server:**
   ```bash
   npm run dev
   ```

2. **Run visual testing helper:**
   ```bash
   npm run test:visual
   ```

3. **Open browser and test each screen:**
   - Navigate to each URL listed
   - Test at all breakpoints
   - Use VISUAL_TESTING_CHECKLIST.md

4. **Run design system verification:**
   ```bash
   npm run test:design-system
   ```

5. **Document issues:**
   - Use the checklists provided
   - Take screenshots
   - Create issue tickets

## Related Documentation

- `../VISUAL_TESTING_CHECKLIST.md` - Comprehensive testing checklist
- `../RESPONSIVE_TESTING_GUIDE.md` - Responsive testing guide
- `../ANIMATION_TESTING_GUIDE.md` - Animation testing guide
- `../DESIGN_SYSTEM_VERIFICATION.md` - Design system checks
- `../VISUAL_TESTING_SUMMARY.md` - Quick reference guide

## Adding New Scripts

When adding new testing scripts:

1. Create the script in this directory
2. Add it to package.json scripts section
3. Document it in this README
4. Follow the existing naming convention
5. Include helpful console output

## Script Requirements

All scripts should:
- Be executable with Node.js
- Provide clear console output
- Include usage instructions
- Handle errors gracefully
- Be documented in this README
