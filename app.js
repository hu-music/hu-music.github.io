(function () {
  const data = window.HOMEPAGE_DATA || {};

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value || "";
    });
  };

  document.title = data.siteTitle || document.title;
  setText("[data-field='siteTitle']", data.siteTitle);
  setText("[data-field='shortName']", data.shortName);
  setText("[data-field='fullName']", data.fullName);
  setText("[data-field='role']", data.role);
  setText("[data-field='sidebarTitle']", data.sidebarTitle);
  setText("[data-field='sidebarAffiliation']", data.sidebarAffiliation);
  setText("[data-field='office']", data.office);
  setText("[data-field='tagline']", data.tagline);
  setText("[data-field='notice']", data.notice);
  setText("[data-field='contactText']", data.contactText);

  const email = document.getElementById("contact-email");
  if (email && data.email) {
    email.href = `mailto:${data.email}`;
    email.textContent = data.email;
  }

  const sidebarEmail = document.getElementById("sidebar-email");
  if (sidebarEmail && data.email) {
    sidebarEmail.href = `mailto:${data.email}`;
    sidebarEmail.textContent = data.email;
  }

  const bio = document.getElementById("bio");
  if (bio) {
    bio.innerHTML = "";
    (data.bioHtml || data.bio || []).forEach((text) => {
      const p = document.createElement("p");
      if (data.bioHtml) {
        p.innerHTML = text;
      } else {
        p.textContent = text;
      }
      bio.appendChild(p);
    });
  }

  const renderPublications = (containerId, items) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    (items || []).forEach((pub) => {
      const article = document.createElement("article");
      article.className = "publication";

      const title = document.createElement("h2");
      title.textContent = pub.title;
      article.appendChild(title);

      const authors = document.createElement("p");
      if (data.highlightAuthor && pub.authors.includes(data.highlightAuthor)) {
        const parts = pub.authors.split(data.highlightAuthor);
        parts.forEach((part, index) => {
          authors.appendChild(document.createTextNode(part));
          if (index < parts.length - 1) {
            const strong = document.createElement("strong");
            strong.textContent = data.highlightAuthor;
            authors.appendChild(strong);
          }
        });
      } else {
        authors.textContent = pub.authors;
      }
      article.appendChild(authors);

      const venue = document.createElement("p");
      venue.textContent = pub.venue;
      article.appendChild(venue);

      const links = document.createElement("div");
      links.className = "pub-links";
      (pub.links || []).forEach((link) => {
        const a = document.createElement("a");
        a.href = link.href;
        a.target = "_blank";
        a.rel = "noreferrer";
        a.textContent = link.label;
        links.appendChild(a);
      });
      article.appendChild(links);

      container.appendChild(article);
    });
  };

  renderPublications("pub-list", data.publications);

  const renderTimeline = (containerId, items) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = "";
    (items || []).forEach((item) => {
      const row = document.createElement("div");
      row.className = "timeline-item";
      const date = document.createElement("div");
      date.className = "timeline-date";
      date.textContent = item.date;

      const body = document.createElement("div");
      const title = document.createElement("p");
      title.className = "timeline-title";
      title.textContent = item.title;
      const meta = document.createElement("p");
      meta.className = "timeline-meta";
      meta.textContent = item.meta;

      body.append(title, meta);
      row.append(date, body);
      container.appendChild(row);
    });
  };

  renderTimeline("education-list", data.education);
  renderTimeline("experience-list", data.experience);
})();
