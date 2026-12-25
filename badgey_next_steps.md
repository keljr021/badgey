
Badgey Next Steps
========================================
- Nice to have:
  - Lock shape (prevent dragging)
  - Auto populate name for draft when saving

- Create: Update UI based on Figma
  - Revise Floating Menu for right side
  - Image: Image doesn't reopen when grabbed from draft
  - Image: Publish badge image didn't generate after publish
  - Align mobile styling

- Login workflow
  - Add route that auto opens home page with login modal open
    - Add session expired message

  - Add session timer between cookie expiration and current time
    - Is this needed?
 
  - Forgot password flow
    - Create new secure route for this
      - Link should only work with the user ID added
      - Password and confirm password
      - Goes to dashboard once changed



- Add followers and following workflow

- Assets: Upload assets file system and store
  - Add image workflow

- Badges
  - Add system badges for achievements

- Search workflow

- Profile workflow
  - Add followers and following
  - Add top badges
  - Add obtained badges
  - Revise profile image for small descriptions

- Admin
  - Add auto-signout when a user is locked or deleted
  - Add author functionality to badges

- System
  - Create seeding for database tables
  - Email system
    - Badge approved/rejected
