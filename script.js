/* ==========================================================================
   AUREUM COLLECTION - JAVASCRIPT & MODAL HANDLER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const modal = document.getElementById("order-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const productInput = document.getElementById("order-product");
  const orderButtons = document.querySelectorAll(".btn-order-trigger");

  // Open Modal & Set Selected Vehicle
  orderButtons.forEach(function (button) {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const productName = this.getAttribute("data-product");

      if (productInput) {
        productInput.value = productName || "Custom Vehicle Allocation";
      }

      if (modal) {
        modal.classList.add("active");
        modal.style.display = "flex"; // Fallback to ensure visibility
        document.body.style.overflow = "hidden";
      }
    });
  });

  // Close Modal with Close (X) Button
  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  // Close Modal when clicking outside the box
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Close Modal on ESC Key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal && modal.classList.contains("active")) {
      closeModal();
    }
  });

  function closeModal() {
    if (modal) {
      modal.classList.remove("active");
      modal.style.display = "none";
      document.body.style.overflow = "auto";
    }
  }
});

// Handle Form Submission
function handleOrderSubmit(event) {
  event.preventDefault();
  const product = document.getElementById("order-product").value;
  alert(
    `Thank you! Your order inquiry for "${product}" has been submitted. An Aureum advisor will contact you within 24 hours.`,
  );

  const form = document.getElementById("order-form");
  const modal = document.getElementById("order-modal");

  if (form) form.reset();
  if (modal) {
    modal.classList.remove("active");
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}
