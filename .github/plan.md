# Practice Software Testing - Toolshop Test Plan

## Application Overview

Practice Software Testing - Toolshop is a full-featured e-commerce web application designed for software testing practice. The application includes product browsing with filtering capabilities, user authentication, product details with related items, shopping cart management, user registration, and contact functionality. This comprehensive test plan covers all major user journeys, edge cases, and critical paths through the application.

## Test Scenarios

### 1. Navigation and Home Page

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify home page loads successfully

**File:** `tests/navigation/home-page-loads.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Wait for page to fully load
  3. Verify page title displays 'Practice Software Testing - Toolshop - v5.0'
  4. Verify main logo is visible and clickable
  5. Verify main navigation menu is present with Home, Categories, Contact, and Sign in options

**Expected Results:**
  - Page loads without errors
  - All navigation elements are visible
  - Page title is correct

#### 1.2. Verify all navigation links work

**File:** `tests/navigation/navigation-links.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Click on Home link in navigation
  3. Verify you remain on home page
  4. Click on Categories button in navigation
  5. Verify Categories dropdown appears
  6. Click on Contact link in navigation
  7. Verify Contact page loads
  8. Click on Logo to return to home
  9. Verify home page loads

**Expected Results:**
  - All navigation links function correctly
  - Categories dropdown appears when clicked
  - Pages load with correct titles
  - Logo navigation works properly

#### 1.3. Verify banner and header content

**File:** `tests/navigation/header-banner.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Verify banner image displays
  3. Verify 'Practice Black Box Testing & Bug Hunting' headline is visible
  4. Verify 'Testing Guide' button is present
  5. Verify '🐛 Bug Hunting' button is present
  6. Click on Testing Guide button
  7. Verify action is triggered or page navigates

**Expected Results:**
  - All header elements are visible and properly positioned
  - Banner image displays correctly
  - Interactive buttons are responsive

#### 1.4. Verify footer and links

**File:** `tests/navigation/footer-links.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Scroll to bottom of page
  3. Verify footer contains GitHub repo link
  4. Verify footer contains Support this project link
  5. Verify footer contains Privacy Policy link
  6. Click on Privacy Policy link
  7. Verify Privacy Policy page opens or loads

**Expected Results:**
  - All footer links are visible
  - Links navigate to correct destinations
  - Footer content displays correctly

#### 1.5. Verify language selector

**File:** `tests/navigation/language-selector.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Locate the language selector button (EN) in header
  3. Click on language selector
  4. Verify language options appear
  5. Verify current language is highlighted

**Expected Results:**
  - Language selector is visible and clickable
  - Language options display correctly
  - Current language is properly indicated

### 2. Product Browsing and Filtering

**Seed:** `tests/seed.spec.ts`

#### 2.1. Verify products display on home page

**File:** `tests/products/products-display.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Wait for products to load
  3. Verify at least 8 products are visible on the page
  4. Verify each product displays: name, image, price, and CO₂ rating
  5. Verify product images are visible and load correctly

**Expected Results:**
  - All products load successfully
  - Product information displays correctly
  - All required product data is visible

#### 2.2. Verify product sorting functionality

**File:** `tests/products/product-sorting.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Locate the Sort dropdown in the filter panel
  3. Click Sort dropdown and select 'Name (A - Z)'
  4. Verify products are sorted alphabetically (A to Z)
  5. Click Sort dropdown and select 'Name (Z - A)'
  6. Verify products are sorted reverse alphabetically (Z to A)
  7. Click Sort dropdown and select 'Price (High - Low)'
  8. Verify products are sorted by price descending
  9. Click Sort dropdown and select 'Price (Low - High)'
  10. Verify products are sorted by price ascending
  11. Click Sort dropdown and select 'CO₂ Rating (A - E)'
  12. Verify products are sorted by CO₂ rating from A to E

**Expected Results:**
  - All sort options work correctly
  - Products reorder correctly for each sort option
  - Sorting is applied immediately

#### 2.3. Verify price range filter

**File:** `tests/products/price-filter.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Locate the Price Range slider in filter panel
  3. Note current price range (0-200)
  4. Drag minimum price slider to $50
  5. Verify products with price below $50 are filtered out
  6. Drag maximum price slider to $100
  7. Verify only products between $50-$100 display
  8. Reset price sliders to full range (0-200)
  9. Verify all products display again

**Expected Results:**
  - Price slider responds to user input
  - Product list updates when price range changes
  - Only products within selected range display
  - Slider values update correctly

#### 2.4. Verify category filter

**File:** `tests/products/category-filter.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Expand 'Hand Tools' category by clicking the checkbox
  3. Verify 'Hand Tools' sub-categories appear (Hammer, Hand Saw, Wrench, Screwdriver, Pliers, Chisels, Measures)
  4. Click on 'Hammer' checkbox
  5. Verify only hammer products display
  6. Uncheck 'Hammer' and check 'Pliers'
  7. Verify only pliers products display
  8. Expand 'Power Tools' category
  9. Verify sub-categories appear (Grinder, Sander, Saw, Drill)
  10. Check 'Power Tools' parent checkbox
  11. Verify all power tools display

**Expected Results:**
  - Category filters work correctly
  - Sub-category selections are respected
  - Product list updates based on category selection
  - Multiple category selections can be applied

#### 2.5. Verify brand filter

**File:** `tests/products/brand-filter.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Scroll to Brands filter section
  3. Verify brand options are available (ForgeFlex Tools, MightyCraft Hardware)
  4. Check 'ForgeFlex Tools' checkbox
  5. Verify only ForgeFlex Tools products display
  6. Uncheck 'ForgeFlex Tools' and check 'MightyCraft Hardware'
  7. Verify only MightyCraft Hardware products display
  8. Check both brand checkboxes
  9. Verify products from both brands display

**Expected Results:**
  - Brand filter works correctly
  - Products filter by brand when selected
  - Multiple brand selections work together

#### 2.6. Verify eco-friendly filter

**File:** `tests/products/eco-friendly-filter.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Scroll to Sustainability section
  3. Verify 'Show only eco-friendly products' checkbox is visible
  4. Check the eco-friendly checkbox
  5. Verify products with A rating in CO₂ display
  6. Verify products with B-E ratings are filtered out
  7. Uncheck eco-friendly checkbox
  8. Verify all products display again

**Expected Results:**
  - Eco-friendly filter toggles correctly
  - Only A-rated CO₂ products display when filter is active
  - All products display when filter is inactive

#### 2.7. Verify search functionality

**File:** `tests/products/search-functionality.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Click on Search textbox in filter panel
  3. Type 'Hammer' in search box
  4. Click Search button
  5. Verify only products with 'Hammer' in name display
  6. Clear search box by clicking X button
  7. Verify all products display again
  8. Type 'Pliers' in search box
  9. Click Search button
  10. Verify only pliers products display

**Expected Results:**
  - Search functionality works correctly
  - Products filter by search keyword
  - Clear button removes search filter
  - Search is case-insensitive

#### 2.8. Verify pagination

**File:** `tests/products/pagination.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Verify pagination controls appear at bottom of product list
  3. Verify page 1 is currently active
  4. Click on page 2 button
  5. Verify page 2 products load
  6. Verify page 2 button is highlighted
  7. Click on page 3 button
  8. Verify page 3 products load
  9. Click Previous button
  10. Verify page 2 products load again
  11. Click Next button
  12. Verify page 3 products load again

**Expected Results:**
  - Pagination controls work correctly
  - Page navigation loads different product sets
  - Current page is highlighted
  - Previous and Next buttons function properly

#### 2.9. Verify combined filters work together

**File:** `tests/products/combined-filters.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Set price range to $10-$50
  3. Select 'Hand Tools' category
  4. Select 'ForgeFlex Tools' brand
  5. Sort by 'Price (Low - High)'
  6. Verify products match all filter criteria
  7. Verify displayed products are within price range
  8. Verify all products are in Hand Tools category
  9. Verify all products are from ForgeFlex Tools brand

**Expected Results:**
  - Multiple filters work together correctly
  - Products match all applied filter criteria
  - Sorting works with filters applied

### 3. Product Details and Actions

**Seed:** `tests/seed.spec.ts`

#### 3.1. Verify product detail page loads

**File:** `tests/product-details/detail-page-loads.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Click on the first product (Combination Pliers)
  3. Wait for product detail page to load
  4. Verify page title contains product name
  5. Verify product image displays on detail page
  6. Verify product name displays as heading
  7. Verify product category and brand display
  8. Verify product price displays

**Expected Results:**
  - Product detail page loads successfully
  - All product information displays correctly
  - Product image loads and displays properly

#### 3.2. Verify product information on detail page

**File:** `tests/product-details/product-info.spec.ts`

**Steps:**
  1. Navigate to product detail page
  2. Verify product name is displayed as h1 heading
  3. Verify product category link is clickable
  4. Verify product brand is displayed and clickable
  5. Verify product price is displayed with currency symbol
  6. Verify CO₂ rating displays with A-E scale
  7. Verify product description is visible
  8. Verify product image attribution/photo credits display

**Expected Results:**
  - All product information displays correctly
  - Category and brand are clickable links
  - Price format is correct
  - CO₂ rating displays properly

#### 3.3. Verify quantity controls on detail page

**File:** `tests/product-details/quantity-controls.spec.ts`

**Steps:**
  1. Navigate to product detail page
  2. Verify quantity field displays with default value of 1
  3. Click 'Increase quantity' button three times
  4. Verify quantity increases to 4
  5. Click 'Decrease quantity' button twice
  6. Verify quantity decreases to 2
  7. Click in quantity textbox and type 10
  8. Verify quantity updates to 10
  9. Click 'Decrease quantity' button until quantity reaches 1
  10. Verify decrease button behavior at minimum quantity

**Expected Results:**
  - Quantity controls respond to user input
  - Quantity increases and decreases correctly
  - Quantity can be directly edited in textbox
  - Minimum quantity is 1

#### 3.4. Verify add to cart functionality

**File:** `tests/product-details/add-to-cart.spec.ts`

**Steps:**
  1. Navigate to product detail page
  2. Verify 'Add to cart' button is visible
  3. Set quantity to 2
  4. Click 'Add to cart' button
  5. Verify success message or notification appears
  6. Verify cart icon in header shows updated count
  7. Navigate to a different product detail page
  8. Set quantity to 3
  9. Click 'Add to cart' button
  10. Verify product is added to cart

**Expected Results:**
  - Add to cart button functions correctly
  - Product is added with specified quantity
  - Cart updates after adding product
  - Multiple products can be added to cart

#### 3.5. Verify add to favorites functionality

**File:** `tests/product-details/add-to-favorites.spec.ts`

**Steps:**
  1. Navigate to product detail page
  2. Verify 'Add to favourites' button is visible
  3. Click 'Add to favourites' button
  4. Verify button state changes (e.g., icon fills or changes)
  5. Verify success notification appears
  6. Navigate to different product detail page
  7. Click 'Add to favourites' button
  8. Verify product is added to favorites
  9. Return to first product detail page
  10. Verify product is still marked as favorite

**Expected Results:**
  - Add to favorites button functions correctly
  - Button state changes when product is favorited
  - Favorites are persisted across pages
  - Multiple products can be added to favorites

#### 3.6. Verify related products section

**File:** `tests/product-details/related-products.spec.ts`

**Steps:**
  1. Navigate to product detail page
  2. Scroll to 'Related products' section
  3. Verify related products section displays
  4. Verify related products are similar to current product
  5. Verify at least 4 related products display
  6. Verify each related product shows: name, image, 'More information' link
  7. Click on related product
  8. Verify related product detail page loads
  9. Verify related product has its own related products section

**Expected Results:**
  - Related products section displays correctly
  - Related products are contextually relevant
  - Clicking related product loads its detail page
  - Each product has a related products section

#### 3.7. Verify product with out of stock status

**File:** `tests/product-details/out-of-stock.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Search for or find 'Long Nose Pliers' product
  3. Verify 'Out of stock' badge displays on product
  4. Click on out of stock product
  5. Verify product detail page loads
  6. Verify 'Out of stock' status displays on detail page
  7. Verify quantity controls may be disabled or warning displays
  8. Attempt to add out of stock product to cart
  9. Verify appropriate error message or warning

**Expected Results:**
  - Out of stock status is clearly indicated
  - Out of stock products cannot be added to cart
  - User receives clear feedback about stock status

### 4. User Authentication

**Seed:** `tests/seed.spec.ts`

#### 4.1. Verify login page loads

**File:** `tests/auth/login-page-loads.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Wait for page to load
  3. Verify page title contains 'Login'
  4. Verify 'Sign in with Google' button displays
  5. Verify email address textbox is present with placeholder 'Your email'
  6. Verify password textbox is present with placeholder 'Your password'
  7. Verify password toggle/visibility button displays
  8. Verify 'Login' button is present
  9. Verify 'Register your account' link is present
  10. Verify 'Forgot your Password?' link is present

**Expected Results:**
  - Login page loads successfully
  - All form elements are visible and properly labeled
  - All required fields are present

#### 4.2. Verify password visibility toggle

**File:** `tests/auth/password-visibility-toggle.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Type password in password field
  3. Verify password is masked/hidden
  4. Click password visibility button
  5. Verify password becomes visible
  6. Click visibility button again
  7. Verify password is masked again

**Expected Results:**
  - Password visibility toggle works correctly
  - Password is hidden by default
  - Password is visible when toggle is activated

#### 4.3. Verify login with valid credentials

**File:** `tests/auth/login-valid-credentials.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Enter valid email in email field
  3. Enter valid password in password field
  4. Click 'Login' button
  5. Wait for page to load
  6. Verify user is logged in (check for user menu or profile icon)
  7. Verify user is redirected to home page or dashboard

**Expected Results:**
  - Login succeeds with valid credentials
  - User session is established
  - User is redirected to appropriate page after login

#### 4.4. Verify login with invalid email

**File:** `tests/auth/login-invalid-email.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Enter invalid email format (e.g., 'invalidemail') in email field
  3. Enter password in password field
  4. Click 'Login' button
  5. Verify validation error appears indicating invalid email format

**Expected Results:**
  - Email validation works correctly
  - Error message displays for invalid email format
  - Form submission is prevented

#### 4.5. Verify login with empty fields

**File:** `tests/auth/login-empty-fields.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Leave email and password fields empty
  3. Click 'Login' button
  4. Verify validation errors appear for required fields
  5. Enter only email, leave password empty
  6. Click 'Login' button
  7. Verify error appears indicating password is required

**Expected Results:**
  - Required field validation works
  - Appropriate error messages display
  - Form submission is prevented with empty fields

#### 4.6. Verify forgot password link

**File:** `tests/auth/forgot-password-link.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Click 'Forgot your Password?' link
  3. Verify forgot password page loads
  4. Verify page allows email entry to reset password

**Expected Results:**
  - Forgot password link navigates to correct page
  - Forgot password page loads successfully

#### 4.7. Verify register account link

**File:** `tests/auth/register-link.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Click 'Register your account' link
  3. Verify registration page loads
  4. Verify page title contains 'Register' or 'Customer registration'

**Expected Results:**
  - Register link navigates to registration page
  - Registration page loads successfully

#### 4.8. Verify Google sign-in button

**File:** `tests/auth/google-signin-button.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/login
  2. Verify 'Sign in with Google' button is visible
  3. Verify button has Google branding/icon
  4. Click 'Sign in with Google' button
  5. Verify Google authentication flow is initiated

**Expected Results:**
  - Google sign-in button is visible and functional
  - Google authentication flow starts correctly

### 5. User Registration

**Seed:** `tests/seed.spec.ts`

#### 5.1. Verify registration page loads

**File:** `tests/registration/registration-page-loads.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Wait for page to load
  3. Verify page title contains 'Register' or 'Customer registration'
  4. Verify form displays all required fields
  5. Verify fields include: First name, Last name, Date of Birth, Street, Postal code, City, State, Country, Phone, Email, Password
  6. Verify password requirements list displays
  7. Verify 'Register' button is present

**Expected Results:**
  - Registration page loads successfully
  - All form fields are visible
  - Password requirements are displayed
  - Page is properly structured and accessible

#### 5.2. Verify required fields validation

**File:** `tests/registration/required-fields-validation.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Click 'Register' button without filling any fields
  3. Verify validation errors appear for all required fields
  4. Fill only First name field
  5. Click 'Register' button
  6. Verify errors appear indicating remaining required fields

**Expected Results:**
  - Required field validation works correctly
  - User receives feedback on missing required fields
  - Form submission is prevented

#### 5.3. Verify date of birth input format

**File:** `tests/registration/date-of-birth-format.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Click on Date of Birth field
  3. Verify placeholder shows 'YYYY-MM-DD' format
  4. Enter invalid date format (e.g., '1990/01/01')
  5. Verify error appears indicating correct format
  6. Clear field and enter valid date (e.g., '1990-01-01')
  7. Verify date is accepted

**Expected Results:**
  - Date format validation works correctly
  - Error message guides user to correct format
  - Valid dates in YYYY-MM-DD format are accepted

#### 5.4. Verify country dropdown

**File:** `tests/registration/country-dropdown.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Click on Country dropdown
  3. Verify dropdown expands with many country options
  4. Verify 'United States of America (the)' option exists
  5. Verify 'Canada' option exists
  6. Verify 'United Kingdom' option exists
  7. Select a country from dropdown
  8. Verify selected country displays in field

**Expected Results:**
  - Country dropdown contains comprehensive list of countries
  - User can select country from dropdown
  - Selected country displays correctly

#### 5.5. Verify password strength indicator

**File:** `tests/registration/password-strength-indicator.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Verify password strength levels display: Weak, Moderate, Strong, Very Strong, Excellent
  3. Enter 'abc' in password field
  4. Verify 'Weak' indicator activates
  5. Clear and enter 'Abc123'
  6. Verify strength indicator updates
  7. Clear and enter 'Abc123!@#'
  8. Verify strength indicator shows higher level
  9. Enter a very strong password meeting all requirements
  10. Verify 'Excellent' or highest level activates

**Expected Results:**
  - Password strength indicator responds to input
  - Strength levels update as password complexity increases
  - Visual feedback guides user to create strong password

#### 5.6. Verify password requirements

**File:** `tests/registration/password-requirements.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Verify password requirements list displays
  3. Verify requirement: At least 8 characters long
  4. Verify requirement: Contain both uppercase and lowercase letters
  5. Verify requirement: Include at least one number
  6. Verify requirement: Have at least one special symbol
  7. Enter password 'password' (8 chars, lowercase only)
  8. Verify requirements not met indicator shows
  9. Update password to 'Password1' (8+ chars, upper/lower, number)
  10. Verify most requirements met
  11. Update password to 'Password1!' (8+ chars, upper/lower, number, symbol)
  12. Verify all requirements are met

**Expected Results:**
  - All password requirements are clearly listed
  - Requirements validation works in real-time
  - User receives visual feedback on requirement compliance

#### 5.7. Verify password visibility toggle on registration

**File:** `tests/registration/password-visibility-toggle-register.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Type password in password field
  3. Verify password is masked/hidden
  4. Click password visibility button
  5. Verify password becomes visible
  6. Click visibility button again
  7. Verify password is masked again

**Expected Results:**
  - Password visibility toggle works on registration page
  - Password is hidden by default
  - Password is visible when toggled

#### 5.8. Verify successful registration

**File:** `tests/registration/successful-registration.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Fill in all required fields with valid data
  3. Use email that doesn't already exist
  4. Enter password meeting all requirements
  5. Click 'Register' button
  6. Wait for registration to complete
  7. Verify success message or redirect to login page
  8. Navigate back to login page and verify new account can login

**Expected Results:**
  - Registration completes successfully
  - User is redirected appropriately
  - New account can be used to login

#### 5.9. Verify duplicate email handling

**File:** `tests/registration/duplicate-email.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/auth/register
  2. Fill in all required fields
  3. Enter email that already exists in system
  4. Click 'Register' button
  5. Verify error message appears indicating email already exists

**Expected Results:**
  - Duplicate email validation prevents registration
  - Clear error message informs user of conflict
  - User is prompted to use different email or login

### 6. Contact Form

**Seed:** `tests/seed.spec.ts`

#### 6.1. Verify contact page loads

**File:** `tests/contact/contact-page-loads.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Wait for page to load
  3. Verify page title contains 'Contact'
  4. Verify contact form is visible
  5. Verify 'Contact' heading displays

**Expected Results:**
  - Contact page loads successfully
  - Contact form is displayed
  - Page is properly structured

#### 6.2. Verify contact form fields

**File:** `tests/contact/contact-form-fields.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Verify form contains: First name field
  3. Verify form contains: Last name field
  4. Verify form contains: Email address field
  5. Verify form contains: Subject dropdown
  6. Verify form contains: Message textbox
  7. Verify form contains: Attachment button
  8. Verify form contains: Send button
  9. Verify Subject dropdown contains: Customer service, Webmaster, Return, Payments, Warranty, Status of my order

**Expected Results:**
  - All form fields are present
  - All fields are properly labeled
  - Subject dropdown contains expected options

#### 6.3. Verify contact form required fields

**File:** `tests/contact/contact-form-required.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Click 'Send' button without filling form
  3. Verify validation errors appear for required fields
  4. Fill First name, Last name, Email
  5. Leave Message empty
  6. Click 'Send' button
  7. Verify error appears indicating Message is required

**Expected Results:**
  - Required field validation works
  - First name, Last name, Email, and Message are required
  - Appropriate error messages display

#### 6.4. Verify email validation in contact form

**File:** `tests/contact/contact-email-validation.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Enter invalid email (e.g., 'invalidemail') in email field
  3. Click 'Send' button
  4. Verify validation error appears for invalid email format
  5. Enter valid email format
  6. Verify validation error clears

**Expected Results:**
  - Email format validation works
  - Invalid email format is rejected
  - Valid email format is accepted

#### 6.5. Verify attachment functionality

**File:** `tests/contact/contact-attachment.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Verify attachment restrictions message displays
  3. Verify message indicates only .txt files allowed
  4. Verify message indicates file size limit (0kb)

**Expected Results:**
  - Attachment restrictions are clearly displayed
  - User is informed of file type and size limitations

#### 6.6. Verify subject selection

**File:** `tests/contact/contact-subject-selection.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Click Subject dropdown
  3. Verify dropdown expands
  4. Select 'Customer service'
  5. Verify 'Customer service' is selected
  6. Click dropdown and select 'Return'
  7. Verify 'Return' is selected
  8. Verify multiple subject selections can be made

**Expected Results:**
  - Subject dropdown functions correctly
  - Different subjects can be selected
  - Selected subject displays in field

#### 6.7. Verify successful contact form submission

**File:** `tests/contact/contact-form-submit.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Fill in all required fields with valid data
  3. Select a subject from dropdown
  4. Enter message content
  5. Click 'Send' button
  6. Wait for submission to complete
  7. Verify success message appears or form resets

**Expected Results:**
  - Contact form submits successfully
  - Success feedback is provided to user
  - Form processes submission correctly

#### 6.8. Verify contact form character limits

**File:** `tests/contact/contact-character-limits.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/contact
  2. Enter very long text in First name field (100+ characters)
  3. Verify character limit prevents excessive input
  4. Enter very long message in Message textbox
  5. Verify message accepts reasonable length of text

**Expected Results:**
  - Field-appropriate character limits are enforced
  - User cannot enter excessively long values in short fields
  - Message field allows adequate text length

### 7. Browser and UI Compatibility

**Seed:** `tests/seed.spec.ts`

#### 7.1. Verify responsive design on mobile viewport

**File:** `tests/compatibility/responsive-mobile.spec.ts`

**Steps:**
  1. Open browser developer tools
  2. Set viewport to mobile size (375x667)
  3. Navigate to https://practicesoftwaretesting.com/
  4. Verify page renders correctly on mobile
  5. Verify navigation menu is accessible (hamburger menu or similar)
  6. Verify products stack vertically
  7. Verify filters are accessible on mobile
  8. Tap on product to view details
  9. Verify product detail page is usable on mobile

**Expected Results:**
  - Page is responsive on mobile viewport
  - All content is accessible on small screens
  - Navigation works on mobile
  - Product information is readable

#### 7.2. Verify responsive design on tablet viewport

**File:** `tests/compatibility/responsive-tablet.spec.ts`

**Steps:**
  1. Open browser developer tools
  2. Set viewport to tablet size (768x1024)
  3. Navigate to https://practicesoftwaretesting.com/
  4. Verify page renders correctly on tablet
  5. Verify layout adjusts appropriately for tablet
  6. Verify filters and products display side by side
  7. Verify all functionality works on tablet view

**Expected Results:**
  - Page is responsive on tablet viewport
  - Layout adapts to tablet screen size
  - All functionality works correctly

#### 7.3. Verify responsive design on desktop viewport

**File:** `tests/compatibility/responsive-desktop.spec.ts`

**Steps:**
  1. Set viewport to desktop size (1920x1080)
  2. Navigate to https://practicesoftwaretesting.com/
  3. Verify page renders correctly on desktop
  4. Verify filters display in sidebar
  5. Verify products display in grid layout
  6. Verify all UI elements are properly aligned

**Expected Results:**
  - Page displays correctly on desktop viewport
  - Layout is optimized for desktop viewing
  - All elements are properly aligned and spaced

#### 7.4. Verify page load performance

**File:** `tests/compatibility/page-load-performance.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Measure page load time using browser performance tools
  3. Verify page loads in reasonable time (< 5 seconds)
  4. Verify all images are loaded
  5. Verify no JavaScript errors in console
  6. Verify all assets load successfully

**Expected Results:**
  - Page loads within acceptable time frame
  - No console errors or warnings
  - All resources load successfully
  - Page is performant

#### 7.5. Verify browser console for errors

**File:** `tests/compatibility/console-errors.spec.ts`

**Steps:**
  1. Open browser console
  2. Navigate to https://practicesoftwaretesting.com/
  3. Wait for page to fully load
  4. Review console for JavaScript errors
  5. Review console for warnings
  6. Navigate through different pages
  7. Verify no critical errors appear during navigation

**Expected Results:**
  - No critical JavaScript errors in console
  - Page functions correctly despite any warnings
  - No 404 errors for critical resources

### 8. Edge Cases and Error Handling

**Seed:** `tests/seed.spec.ts`

#### 8.1. Verify handling of network timeout

**File:** `tests/edge-cases/network-timeout.spec.ts`

**Steps:**
  1. Open browser developer tools and throttle network to very slow
  2. Navigate to https://practicesoftwaretesting.com/
  3. Wait for page to load
  4. Verify user receives feedback that page is loading
  5. Verify page eventually loads or displays error message
  6. Restore normal network speed

**Expected Results:**
  - Application handles slow network gracefully
  - User receives appropriate feedback during loading
  - Page eventually loads or displays helpful error

#### 8.2. Verify handling of product not found

**File:** `tests/edge-cases/product-not-found.spec.ts`

**Steps:**
  1. Navigate to invalid product URL (e.g., /product/invalid-id)
  2. Verify appropriate error message displays
  3. Verify user is offered option to return to home or view products
  4. Click to return to home
  5. Verify home page loads

**Expected Results:**
  - Invalid product ID is handled gracefully
  - User receives helpful error message
  - Navigation option is provided

#### 8.3. Verify back button functionality

**File:** `tests/edge-cases/back-button.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Apply filters and sort products
  3. Click on a product
  4. Click browser back button
  5. Verify you return to home page
  6. Verify filters and sort are maintained (if applicable)
  7. Click product again
  8. Navigate to product detail page
  9. Click back button multiple times
  10. Verify you can return to various pages

**Expected Results:**
  - Back button works correctly
  - Browser history is maintained
  - Page state may or may not be preserved (depending on implementation)

#### 8.4. Verify handling of special characters in search

**File:** `tests/edge-cases/special-characters-search.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Enter special characters in search (e.g., '@#$%')
  3. Click Search button
  4. Verify search handles special characters gracefully
  5. Verify no products match or appropriate message displays
  6. Search for valid product name
  7. Verify search works normally

**Expected Results:**
  - Special characters are handled without errors
  - Search returns appropriate results
  - Application doesn't crash with special input

#### 8.5. Verify handling of very long search query

**File:** `tests/edge-cases/long-search-query.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Enter very long search query (100+ characters)
  3. Click Search button
  4. Verify search processes long query
  5. Verify no error occurs
  6. Verify no products match or appropriate results display

**Expected Results:**
  - Long search queries are handled without error
  - Application doesn't crash with long input
  - Search results are appropriate

#### 8.6. Verify handling of rapid clicks

**File:** `tests/edge-cases/rapid-clicks.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Rapidly click Add to cart button multiple times
  3. Verify only one product is added (no duplicates due to rapid clicks)
  4. Rapidly click pagination buttons
  5. Verify only one page navigation occurs
  6. Verify no errors occur

**Expected Results:**
  - Rapid clicks are debounced appropriately
  - Duplicate actions don't occur
  - Application remains stable

#### 8.7. Verify empty filter results

**File:** `tests/edge-cases/empty-filter-results.spec.ts`

**Steps:**
  1. Navigate to https://practicesoftwaretesting.com/
  2. Apply combination of filters with no matching products
  3. Set price range to $1000-$2000 (no products in range)
  4. Verify appropriate message displays (no products found)
  5. Verify filters can be cleared
  6. Verify products reappear after clearing filters

**Expected Results:**
  - Empty results are handled gracefully
  - User receives appropriate feedback
  - Filters can be cleared to see all products
