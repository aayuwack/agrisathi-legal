/* AgriSathi Account Deletion Request — static form handler
 *
 * SETUP (required before the form can accept requests):
 * 1. Create a free form at https://formspree.io/ and set its notification /
 *    destination email to agrisathi18@gmail.com.
 * 2. Replace "YOUR_FORM_ID" below with the Formspree form ID, and replace the
 *    same placeholder in the <form action="..."> attribute in
 *    delete-account.html (the no-JavaScript fallback).
 *
 * Formspree's form ID is a public form endpoint, not an API key. Never put
 * API keys, passwords or other secret credentials in this file.
 */
(function () {
  "use strict";

  var FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
  var SUPPORT_EMAIL = "agrisathi18@gmail.com";
  var PLACEHOLDER = "YOUR_FORM_ID";
  var MIN_FILL_MS = 1500;
  var SUBMIT_COOLDOWN_MS = 30000;
  var ALLOWED_REASONS = [
    "",
    "No longer using AgriSathi",
    "Privacy concerns",
    "Switching to another application",
    "Other"
  ];

  var form = document.getElementById("deletion-request-form");
  if (!form) {
    return;
  }
  // Use the custom accessible validation below when JS is available; native
  // HTML5 validation remains active as a fallback when JS is disabled.
  form.noValidate = true;

  var loadedAt = Date.now();
  var lastSubmitAt = 0;
  var isSubmitting = false;

  var status = document.getElementById("form-status");
  var statusTitle = document.getElementById("status-title");
  var statusMessage = document.getElementById("status-message");
  var statusFallback = document.getElementById("status-fallback");
  var statusMailto = document.getElementById("status-mailto");
  var submitButton = document.getElementById("submit-request");
  var submitLabel = document.getElementById("submit-label");

  var fields = {
    email: document.getElementById("request-email"),
    name: document.getElementById("request-name"),
    reason: document.getElementById("request-reason"),
    comments: document.getElementById("request-comments"),
    confirmation: document.getElementById("request-confirmation"),
    gotcha: document.getElementById("_gotcha"),
    replyto: document.getElementById("_replyto"),
    destination: document.getElementById("destination_email")
  };

  function hideStatus() {
    if (status) {
      status.className = "form-status";
      status.hidden = true;
    }
  }

  function showStatus(type, title, message, fallbackHref) {
    if (!status) {
      return;
    }
    status.className = "form-status form-status--" + type + " is-visible";
    status.hidden = false;
    status.setAttribute("role", type === "error" ? "alert" : "status");
    if (statusTitle) {
      statusTitle.textContent = title;
    }
    if (statusMessage) {
      statusMessage.textContent = message;
    }
    if (statusFallback && statusMailto) {
      if (fallbackHref) {
        statusMailto.setAttribute("href", fallbackHref);
        statusFallback.hidden = false;
      } else {
        statusFallback.hidden = true;
      }
    }
    status.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function setFieldError(input, message) {
    if (!input) {
      return;
    }
    input.setAttribute("aria-invalid", "true");
    var errorId = input.getAttribute("aria-describedby");
    if (errorId) {
      var error = document.getElementById(errorId);
      if (error) {
        error.textContent = message;
        error.classList.add("is-visible");
      }
    }
    if (input === fields.confirmation) {
      var panel = input.closest(".checkbox-panel");
      if (panel) {
        panel.classList.add("is-invalid");
      }
    }
  }

  function clearFieldError(input) {
    if (!input) {
      return;
    }
    input.removeAttribute("aria-invalid");
    var errorId = input.getAttribute("aria-describedby");
    if (errorId) {
      var error = document.getElementById(errorId);
      if (error) {
        error.textContent = "";
        error.classList.remove("is-visible");
      }
    }
    if (input === fields.confirmation) {
      var panel = input.closest(".checkbox-panel");
      if (panel) {
        panel.classList.remove("is-invalid");
      }
    }
  }

  function validateForm() {
    var firstInvalid = null;
    var email = fields.email ? fields.email.value.trim() : "";
    var name = fields.name ? fields.name.value.trim() : "";
    var reason = fields.reason ? fields.reason.value : "";
    var comments = fields.comments ? fields.comments.value.trim() : "";
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    clearFieldError(fields.email);
    clearFieldError(fields.name);
    clearFieldError(fields.reason);
    clearFieldError(fields.comments);
    clearFieldError(fields.confirmation);

    if (!email) {
      setFieldError(fields.email, "Please enter your registered email address.");
      firstInvalid = firstInvalid || fields.email;
    } else if (!emailPattern.test(email) || email.length > 254) {
      setFieldError(
        fields.email,
        "Please enter a valid email address, for example name@example.com."
      );
      firstInvalid = firstInvalid || fields.email;
    }

    if (name.length > 120) {
      setFieldError(fields.name, "Please keep your full name under 120 characters.");
      firstInvalid = firstInvalid || fields.name;
    }

    if (ALLOWED_REASONS.indexOf(reason) === -1) {
      setFieldError(fields.reason, "Please choose one of the listed reasons.");
      firstInvalid = firstInvalid || fields.reason;
    }

    if (comments.length > 1000) {
      setFieldError(fields.comments, "Please keep additional comments under 1000 characters.");
      firstInvalid = firstInvalid || fields.comments;
    }

    if (!fields.confirmation || !fields.confirmation.checked) {
      setFieldError(
        fields.confirmation,
        "Please confirm that you want to request deletion of your account and associated data."
      );
      firstInvalid = firstInvalid || fields.confirmation;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function buildMailto() {
    var email = fields.email ? fields.email.value.trim() : "";
    var name = fields.name ? fields.name.value.trim() : "";
    var reason = fields.reason ? fields.reason.value : "";
    var comments = fields.comments ? fields.comments.value.trim() : "";
    var lines = [
      "Please delete my AgriSathi Firebase Authentication account and associated data.",
      "",
      "Registered email address: " + (email || "[enter email]"),
      "Full name: " + (name || "[optional]"),
      "Reason for deletion: " + (reason || "[optional]"),
      "Additional comments: " + (comments || "[optional]"),
      "",
      "I confirm that I want to request deletion of my AgriSathi account and associated data."
    ];
    return (
      "mailto:" +
      SUPPORT_EMAIL +
      "?subject=" +
      encodeURIComponent("AgriSathi account deletion request") +
      "&body=" +
      encodeURIComponent(lines.join("\r\n"))
    );
  }

  function setLoading(loading) {
    isSubmitting = loading;
    if (submitButton) {
      submitButton.disabled = loading;
      submitButton.classList.toggle("is-loading", loading);
    }
    if (submitLabel) {
      submitLabel.textContent = loading
        ? "Submitting request..."
        : "Submit Deletion Request";
    }
  }

  Object.keys(fields).forEach(function (key) {
    var input = fields[key];
    if (!input || key === "gotcha" || key === "replyto" || key === "destination") {
      return;
    }
    var eventName = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(eventName, function () {
      clearFieldError(input);
      hideStatus();
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideStatus();

    if (isSubmitting) {
      return;
    }

    // Honeypot + minimum fill time: basic spam protection.
    if (fields.gotcha && fields.gotcha.value.trim() !== "") {
      showStatus(
        "error",
        "Request could not be submitted",
        "This submission was rejected by spam protection. Please email the developer directly if you need help."
      );
      return;
    }
    if (Date.now() - loadedAt < MIN_FILL_MS) {
      showStatus(
        "error",
        "Please try again",
        "The form was submitted too quickly. Please review your details and try again."
      );
      return;
    }
    if (lastSubmitAt && Date.now() - lastSubmitAt < SUBMIT_COOLDOWN_MS) {
      showStatus(
        "error",
        "Request already submitted",
        "A deletion request was submitted just now. Please wait a short while before submitting another one."
      );
      return;
    }

    if (!validateForm()) {
      return;
    }

    var fallbackHref = buildMailto();

    // Never report success while the Formspree endpoint is still a placeholder.
    if (FORMSPREE_ENDPOINT.indexOf(PLACEHOLDER) !== -1) {
      showStatus(
        "error",
        "Request not sent — form setup needed",
        "The deletion request form has not been connected to a form endpoint yet, so nothing was submitted. Please email agrisathi18@gmail.com directly using the link below, or ask the developer to configure the Formspree endpoint.",
        fallbackHref
      );
      return;
    }

    if (fields.replyto) {
      fields.replyto.value = fields.email.value.trim();
    }
    if (fields.destination) {
      fields.destination.value = SUPPORT_EMAIL;
    }

    setLoading(true);

    fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    })
      .then(function (response) {
        return response.json().then(
          function (data) {
            return { ok: response.ok, data: data };
          },
          function () {
            return { ok: response.ok, data: null };
          }
        );
      })
      .then(function (result) {
        var serviceOk = !result.data || result.data.ok !== false;
        if (result.ok && serviceOk) {
          lastSubmitAt = Date.now();
          form.reset();
          loadedAt = Date.now();
          showStatus(
            "success",
            "Deletion request submitted",
            "Your request has been sent to the AgriSathi developer at agrisathi18@gmail.com. This is a request, not an automatic deletion: the developer will review it and may contact you to verify account ownership before processing deletion."
          );
        } else {
          var detail = "";
          if (result.data && Array.isArray(result.data.errors) && result.data.errors.length) {
            detail =
              " " +
              result.data.errors
                .map(function (item) {
                  return item && item.message ? item.message : "";
                })
                .filter(Boolean)
                .join(" ");
          }
          showStatus(
            "error",
            "Request could not be submitted",
            "The form service did not accept your request." +
              detail +
              " Nothing was sent; please try again or email the developer directly.",
            fallbackHref
          );
        }
      })
      .catch(function () {
        showStatus(
          "error",
          "Request could not be submitted",
          "A network error prevented your request from being sent. Please check your connection and try again, or email the developer directly.",
          fallbackHref
        );
      })
      .finally(function () {
        setLoading(false);
      });
  });
})();
