// 1. Inject header
fetch('fetch.html')
  .then(response => response.text())
  .then(data => {
    // Turn the raw HTML string into a parseable DOM document
    const parser = new DOMParser();
    const doc = parser.parseFromString(data, 'text/html');

    // Extract only the specific element/div you want
    const targetElement = doc.querySelector('#navbar');

    if (!targetElement) {
      console.error('Target element not found in the fetched file.');
      return;
    }

// 2. Inject the extracted element into the container
    const container = document.getElementById('navbar_container');
    if (container) {
      container.outerHTML = targetElement.outerHTML; // Use targetElement.outerHTML if you don't want to keep the wrapper tag

// 3. Hook up your menu buttons right after the header appears
      const menubutton = document.getElementById('menu_button');
      const closebutton = document.getElementById('close_button_for_menu_overlay');
      const menuoverlay = document.getElementById('menu_overlay');

      if (menubutton && closebutton && menuoverlay) {
        menubutton.addEventListener('click', () => {
          menuoverlay.classList.add('active');
        });

        closebutton.addEventListener('click', () => {
          menuoverlay.classList.remove('active');
        });
      }
    }
  })
  .catch(error => console.error('Error loading navbar:', error));

// 4. Inject Footer
fetch('fetch.html')
  .then(response => response.text())
  .then(data => {
    // Turn the raw HTML string into a parseable DOM document
    const parser = new DOMParser();
    const doc = parser.parseFromString(data, 'text/html');

    // Extract only the specific element/div you want
    const targetElement = doc.querySelector('#footer');

    if (!targetElement) {
      console.error('Target element not found in the fetched file.');
      return;
    }
    // Inject the extracted footer into the container
    const container = document.getElementById('footer_container');
    if (container) {
      container.outerHTML = targetElement.outerHTML;
    }
    })
  .catch(error => console.error('Error loading navbar:', error));
  /*Placeholder Animation */
document.addEventListener("DOMContentLoaded", () => {
  const tutorbotinput = document.getElementById("tutorbot_input");
  const words = ["Ask anything...", "Need help with naming compounds?...", "Wanna hear some organic chemistry facts?..."];
  let wordIndex = 0, charIndex = 0, isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];
    
    // Set placeholder to a slice of the current word
    tutorbotinput.placeholder = currentWord.substring(0, charIndex);

    if (!isDeleting) {
      charIndex++;
      if (charIndex > currentWord.length) {
        isDeleting = true;
        setTimeout(type, 1500); // Pause when word is fully typed
        return;
      }
    } else {
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length; // Move to next word
        setTimeout(type, 500); // Pause before next word starts typing
        return;
      }
    }

    setTimeout(type, isDeleting ? 50 : 100); // Faster when deleting
  }

  type();
});

// 5. Fetching go up button
fetch('fetch.html')
  .then(response => response.text())
  .then(data => {
    // Turn the raw HTML string into a parseable DOM document
    const parser = new DOMParser();
    const doc = parser.parseFromString(data, 'text/html');

    // Extract only the specific element/div you want
    const targetElement = doc.querySelector('#go_up_button');

    if (!targetElement) {
      console.error('Target element not found in the fetched file.');
      return;
    }

// Inject the extracted go_up_button into the container (go_up_button_container)
    const container = document.getElementById('go_up_button_container');
    if (container) {
      container.outerHTML = targetElement.outerHTML; // Use targetElement.outerHTML if you don't want to keep the wrapper tag
    }
  })
  .catch(error => console.error('Error loading go up button:', error));
