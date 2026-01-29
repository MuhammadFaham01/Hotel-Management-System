import React from "react";

const Footer = () => {
  return (
    // This div assumes it is placed correctly at the very bottom of the main layout.
    // If you need it to span the full width of the main content area (excluding the sidebar),
    // ensure its parent container handles the margin/offset for the sidebar.
    // We remove 'pt-4' (top padding) as it often creates the unwanted space above the footer content.
    <div className="container-fluid px-4">
      <div className="bg-light rounded-top p-4 mt-4"> {/* Added mt-4 for a little margin if needed */}
        <div className="row">
          <div className="col-12 col-sm-6 text-center text-sm-start">
            &copy; <a href="#">Your Site Name</a>, All Right Reserved.
          </div>
          <div className="col-12 col-sm-6 text-center text-sm-end">
            {/* Template credit notice */}
            Designed By <a href="https://htmlcodex.com">HTML Codex</a>
            <br />
            Distributed By{" "}
            <a
              className="border-bottom"
              href="https://themewagon.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              ThemeWagon
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;