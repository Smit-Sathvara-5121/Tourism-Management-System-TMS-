import React from 'react'

const AdminFooter = () => {
  return (
    <>
   <footer>
      <div className="footer-text">
        <p>
          CopyRight &copy;
          <script>
            document.write(new Date().getFullYear());
          </script>
          All rights reserved. 
        </p>
      </div>
    </footer>

    </>
  )
}

export default AdminFooter