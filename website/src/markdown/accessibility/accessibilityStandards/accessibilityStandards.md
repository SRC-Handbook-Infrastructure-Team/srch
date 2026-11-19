---
title: Accessibility Standards
identifier: "2.b"
order: 2
final: false
lastUpdated: November 12, 2026
---

This chapter takes a developer-focused approach to digital accessibility. Building on the broader principles of inclusive design ([What is Accessibility?](/accessibility/whatIsAccessibility)), it serves as a guide on what accessibility standards are and how to implement them into websites and digital interfaces. While the chapter is particularly relevant to front-end development courses and assignments, it also provides a useful foundation for anyone designing, building, and evaluating interfaces.

## The Importance of Website Accessibility

Just as accessibility is important in physical environments, it is important in digital ones. Making websites accessible improves everyone's user experience and is necessary to ensure users with visual, hearing, motor, and cognitive disabilities, including those who use assistive technology, can independently navigate online content.

The scale of this issue is significant because "4.9% of U.S. adults have a vision disability with blindness or serious difficulty seeing even when wearing glasses, requiring screen readers, 5.7% of U.S. adults are deaf or have serious difficulty hearing, and 10.8% of people with a disability have a cognition disability with serious difficulty concentrating, remembering, or making decisions."[^1] These users depend on accessible design to participate independently in digital life.

Despite these statistics, many websites are not accessible to everyone. {webaim|WebAIM} found in their 2026 "Million" report that across more than one million websites and homepages, there were 56.1 detectable accessibility issues on average per page. Furthermore, 95.9% of homepages had detectable {wcag|Web Content Accessibility Guidelines (WCAG)} failures, meaning the vast majority of the web is still inaccessible.[^2]

## User Needs and the POUR Framework

The four primary disability categories relevant to web accessibility are visual, hearing, motor, and cognitive disabilities.[^3] Visual disabilities may include blindness, low vision, and color vision impairments. Hearing disabilities may include deafness and hearing loss. Motor disabilities may include limited fine motor control, paralysis, or tremors. Cognitive disabilities may include difficulty with memory, concentration, language processing, and decision-making.

The POUR principles[^4] are a set of four principles from WCAG, the leading international standard for web accessibility. Every accessibility requirement maps back to one of these principles, together defining clear criteria for evaluating accessibility of content.

| Principle | Definition | Example |
| --- | --- | --- |
| Perceivable | Information and UI components must be presented in ways users can perceive | Providing text alternatives for images so screen readers can convey the content |
| Operable | Users must be able to operate the interface | Ensuring all functionality is available via keyboard, not just a mouse |
| Understandable | Content must be presented in ways that are clear and predictable | Using plain language, clear error messages, and consistent navigation |
| Robust | Content must be robust enough to be interpreted reliably by a wide variety of assistive technologies | Writing clean, valid HTML that screen readers and other tools can parse correctly |

## Standards of Accessibility

In 1990, the United States passed the [Americans with Disabilities Act (ADA)](https://www.ada.gov/) to guarantee equal opportunity and civil rights protections for individuals with disabilities. The ADA prohibits discrimination based on disability and promotes equal access to public spaces and services.[^5] It applies to all public and private U.S. entities that employ 15 or more people. Initially, the ADA only applied to physical spaces. However, in 2024, the Department of Justice updated its regulation under Title II of the ADA to include government-operated digital spaces, specifically saying that almost all “online services offered by state and local governments” must follow the WCAG 2.1 Level AA standard.[^6]

WCAG guidelines, which map directly to the POUR principles, are structured across three levels of compliance, each building on the last:

| Levels of compliance | Success criteria | Examples |
| --- | --- | --- |
| Level A: Basic Accessibility | Provide text alternatives for meaningful images, captions for pre-recorded videos with audio, and keyboard operation without keyboard traps. | If a form has a required field, one cannot just make the box red. Instead, one should add a text indicator, like an asterisk (\*), so colorblind users know it's required. All functionality (links, buttons, forms) is usable not only with a mouse, but also via keyboard. Content does not flash more than three times per second to prevent seizures. |
| Level AA: Strong Accessibility | Provide text contrast of at least 4.5:1 for ordinary text and 3:1 for large text, subject to exceptions; allow text enlargement to 200% without loss of content or functionality; make keyboard focus visible. | Regular text must have a contrast ratio of at least 4.5:1 against its background (e.g., dark gray text on a light gray background). Captions are provided for live audio and video content. Texts should be able to be resized up to 200 percent without breaking the layout or losing content. |
| Level AAA: Excellent Accessibility | Provide enhanced text contrast—generally 7:1 for ordinary text—and sign language interpretation for pre-recorded videos with audio; support keyboard operation without exceptions. | The contrast ratio requirement jumps to 7:1 (e.g., nearly pure black text on a pure white background), ensuring maximum legibility for users with low vision. Pre-recorded videos include sign language interpretation. Audio descriptions are provided for all important visual content in videos. |

Considering that WCAG is a legally required technical standard in the U.S., compliance with it is organized and standardized in the following outlined levels:

### Level A: Basic Accessibility

Level A focuses on the most minimal features a website must have to ensure it is at least technically usable by people with disabilities. Ultimately, Level A sets a baseline for limited accessibility. Satisfying only this level does not enable a fully inclusive user experience. Developers should view this standard not as a goal, but rather as a checkpoint towards a more accessible website.

{level-a-criteria|The A level of accessibility} is often found on beta project sites, personal blogs, or small-business websites that typically have limited time, resources, or reach. Larger websites with significant reach that only meet Level A {risk-legal-action|risk legal action} from the Department of Justice or from users with disabilities who are unable to access their website.[^7]

**What would it take technically to achieve Level A?**

Many Level A requirements can be implemented using standard HTML and straightforward front-end development practices:

- **Add alternative text:** Use the alt attribute in HTML to describe images that communicate information.
- **Support keyboard navigation:** Make sure users can access links, buttons, forms, and other interactive elements using the Tab, Enter, Space, and arrow keys where appropriate.
- **Use semantic HTML:** Structure pages with meaningful headings, lists, buttons, and form labels so assistive technologies can interpret how content is organized.
- **Provide alternatives to audio and video:** Add captions for pre-recorded synchronized videos and text transcripts for audio-only content.
- **Avoid relying on color alone:** Required form fields should have a visible text label or indicator rather than only a red border.
- **Prevent harmful flashing content:** Avoid flashing effects that exceed WCAG thresholds and could trigger seizures.

### Level AA: Strong Accessibility

Level AA {level-aa-expands|expands on Level A} with the {level-aa-criteria|addition of 20 features} and works to make digital content accessible in more situations without extreme complexity. Ultimately, achieving Level AA means the website can be used and understood by most users with and without disabilities.

Level AA is widely used as a practical accessibility target. It is also the technical standard specified in the U.S. Department of Justice's 2024 Title II regulation for state and local government websites and mobile applications, subject to its implementation deadlines and exceptions.[^9] Meeting Level AA means satisfying all applicable Level A and Level AA success criteria.

**What would it take technically to achieve Level AA?**

Achieving Level AA generally requires more deliberate design decisions, responsive development, and testing across different user environments:

- **Meet minimum color-contrast requirements:** Use a contrast checker to verify that regular text generally has at least a 4.5:1 contrast ratio against its background, while large text has at least 3:1.
- **Support text resizing and responsive layouts:** Use relative text sizes and flexible CSS layouts so users can enlarge text to 200% without losing content or functionality.
- **Make keyboard focus clearly visible:** Provide an obvious visual indicator showing which link, button, or input currently has keyboard focus.
- **Improve form accessibility:** Use descriptive labels, identify input errors, provide suggestions for correcting mistakes, and implement additional safeguards for important legal or financial submissions.
- **Ensure sufficient contrast for interface components:** Buttons, form boundaries, and meaningful graphical elements generally need at least 3:1 contrast against adjacent colors.
- **Provide additional multimedia accessibility:** Include accurate captions for live synchronized media and audio descriptions for pre-recorded videos.
- **Maintain consistent and predictable navigation:** Keep recurring menus, links, and interface components organized consistently so users do not have to relearn how the website works on each page.

### Level AAA: Excellent Accessibility

Level AAA is the highest conformance level under WCAG. It builds on Levels A and AA by {level-aaa-criteria|introducing additional requirements}[^11] designed to address accessibility needs that may not be fully accommodated by the previous levels, such as {sign-language-interpretation|providing sign language interpretation} for all video content or achieving a 7:1 color contrast ratio across the entire site.

These requirements can provide meaningful improvements for particular groups of users, including people with low vision, hearing disabilities, and cognitive disabilities. However, Level AAA should not be understood as a guarantee of universal accessibility. Different disabilities may require different or even competing accommodations. Also, some Level AAA criteria may not be feasible for every type of digital content.

Developers should consider Level AA a strong baseline while identifying opportunities to implement additional Level AAA criteria when they would meaningfully improve the experience of their users. The most notable website to reach Level AAA is [W3C](https://www.w3.org/), the organization that creates WCAG.

**What would it take technically to achieve Level AAA?**

- **Increase text contrast:** Design text and background combinations that generally achieve a 7:1 contrast ratio for regular text and 4.5:1 for large text, subject to WCAG exceptions.
- **Provide sign language interpretation for pre-recorded videos:** Produce interpreted versions of audiovisual content and integrate the interpreter into the video or provide an accessible alternative version.
- **Offer extended audio descriptions:** For videos where important visual information cannot be adequately described, provide versions with additional pauses that allow more detailed audio descriptions.
- **Design interactions that allow users sufficient time to read and complete tasks.**
- **Support keyboard operation without exceptions:** Ensure that all functionality can be operated through a keyboard interface.

## Tools to support design of accessible interfaces

The references below are helpful to check whether a website follows WCAG guidelines. There are also tools for increasing accessibility in front-end development. These links are not exhaustive and are intended to support students as a starting point for exploring accessibility.

**Check if a website follows WCAG guidelines:**

- [WAVE Web Accessibility Evaluation](https://wave.webaim.org/)
- [WebAIM: Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Accessibility Checker](https://www.accessibilitychecker.org/)
- [Level A and AA Website Checklist](https://usability.yale.edu/web-accessibility/articles/wcag2-checklist)

**Tools for front-end development:**

- [Lighthouse Accessibility Assessment](https://developer.chrome.com/docs/lighthouse/overview): Chrome extension that audits the accessibility of a page
- [Adobe’s React Aria](https://react-spectrum.adobe.com/react-aria/index.html): provides a library of accessible React components
- [ARIA landmark roles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/landmark_role): allows developers to classify the website’s structure
- [Bureau of Internet Accessibility](https://www.boia.org/)

## Conclusion

When creating websites or other digital resources, developers should do so with accessibility in mind. Retrofitting accessibility after the fact is significantly more time-consuming and costly than building it in from the beginning. More importantly, leaving it as an afterthought means real users with disabilities encounter barriers when trying to use digital interfaces. By aiming for at least Level AA compliance and testing with people with disabilities throughout development, teams can build digital experiences that are not just legally compliant but inclusive for everyone.

[^1]: Cudd, Geoff. “57 Web Accessibility Statistics [Updated for 2026].” _Don’t Do It Yourself_, February 7, 2024. https://ddiy.co/web-accessibility-statistics/.

[^2]: WebAIM. “The WebAIM Million.” WebAIM - Web Accessibility In Mind, 2026. https://webaim.org/projects/million/.

[^3]: WebAIM. “Introduction to Web Accessibility.” Accessed November 5, 2026. https://webaim.org/intro/.

[^4]: Rients, Jeff. “What Is the POUR Framework?” _Edvice Exchange_, Center for the Advancement of Teaching, July 8, 2025. https://sites.temple.edu/edvice/2025/07/08/what-is-the-pour-framework/.

[^5]: Commonwealth of Massachusetts. “Americans with Disabilities Act (ADA) Title II Digital Accessibility Information.” https://www.mass.gov/info-details/americans-with-disabilities-act-ada-title-ii-digital-accessibility-information.

[^6]: U.S. Department of Justice. “Guidance on Web Accessibility and the ADA.” https://www.ada.gov/resources/web-guidance.

[^7]: Sommerfield, Lori, Eve Hill, Susan Fahey Desmond, and Matt Ater. “Digital Accessibility Under Title III of the ADA: Recent Developments and Risk Mitigation Best Practices.” _American Bar Association Business Law Today_, August 13, 2025. https://www.americanbar.org/groups/business_law/resources/business-law-today/2025-august/digital-accessibility-under-title-iii-ada/.

[^8]: Bikkani, Aditya. “The Three Levels Of Accessibility.” AEL Data, July 24, 2024. https://aeldata.com/three-levels-of-accessibility/.

[^9]: ADA.gov. “Fact Sheet: New Rule on the Accessibility of Web Content and Mobile Apps Provided by State and Local Governments.” March 8, 2024. https://www.ada.gov/resources/2024-03-08-web-rule/.

[^10]: W3C Web Accessibility Initiative (WAI). “What’s New in WCAG 2.1.” Accessed November 5, 2026. https://www.w3.org/WAI/standards-guidelines/wcag/new-in-21/.

[^11]: Bikkani, Aditya. “The Three Levels Of Accessibility.” AEL Data, July 24, 2024. https://aeldata.com/three-levels-of-accessibility/.

[^12]: W3C. “Web Content Accessibility Guidelines (WCAG) 2.1.” Accessed November 5, 2026. https://www.w3.org/TR/WCAG21/.

[^13]: _Robles v. Domino’s Pizza, LLC_, No. 17-55504 (9th Cir. Jan. 15, 2019). https://law.justia.com/cases/federal/appellate-courts/ca9/17-55504/17-55504-2019-01-15.html.

[^14]: Disability Law United. “National Association of the Deaf v. Harvard and National Association of the Deaf v. MIT.” Accessed November 5, 2026. https://disabilitylawunited.org/case/online-content-lawsuit-harvard-mit/.

## Sidebar

webaim:
Heading: Sidebar: WebAIM

WebAIM (Web Accessibility In Mind) is a non-profit service center at Utah State University that supports individuals and organizations in creating accessible content through instructional materials, accessibility evaluation tools, and research. WebAIM lives within the [Institute for Disability Research, Policy & Practice](https://idrpp.usu.edu/) at Utah State University that leads evidence-based education and research, as well as providing direct technical assistance services to communities.

They produce their “Million” reports through a large-scale automated accessibility study: the researchers select one million popular website home pages, analyze their rendered pages with the [WAVE](https://wave.webaim.org/) accessibility engine, a suite of evaluation tools produced by WebAIM to facilitate web accessibility analysis, then aggregate the findings and compare them across years and types of websites. It does not serve as a manual audit of a million sites, nor an evaluation of every page within those sites, but WebAIM uses these findings to identify patterns and trends of web accessibility to better focus their efforts.

wcag:
Heading: Sidebar: Web Content Accessibility Guidelines (WCAG)

[Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/TR/WCAG21/)[^12] are international technical standards for making websites and web applications accessible to people with disabilities—including people with visual, hearing, motor, cognitive, and neurological impairments. Developed by the World Wide Web Consortium (W3C), they translate accessibility into specific, testable requirements for content, design, and code. While these principles serve as an important baseline, even the highest conformance level does not address every disability-related need.

risk-legal-action:
CaseStudy: accessibility/accessibilityStandards/dominos-pizza-robles

level-a-criteria:
Heading: Sidebar: Level A Success Criteria

Level A Success Criteria:[^8]

- **Non-text Content:** All non-text content that is presented to the user has a text alternative that serves the equivalent purpose.
- **Meaningful Sequence:** Provide an alternative representation of the order of content without changing its meaning.
- **Use of Color:** Avoid using only colors to convey information to users.
- **Audio Control:** Ensure that there is a way to pause or stop the auto-playing audio that lasts for more than 3 seconds.
- **Three flashes or below threshold:** Web pages must ensure that no content flashes more than three times a second, otherwise, it may trigger seizures for people with conditions like photosensitive epilepsy.

level-aa-expands:
CaseStudy: accessibility/accessibilityStandards/nad-harvard-mit-captioning

level-aa-criteria:
Heading: Sidebar: Level AA Success Criteria (WCAG 2.1)

Level AA Success Criteria (WCAG 2.1)[^10]

- Captions for live audio/video
- Audio description for pre-recorded video
- Contrast ratio of at least 4.5:1 for regular text
- Text can be resized up to 200% without loss of content
- No images of text (use real text instead)
- Reflow — content works on small screens without horizontal scrolling
- Non-text contrast — UI components have 3:1 contrast ratio
- Text spacing adjustable without loss of content
- Content on hover/focus is dismissible and persistent
- Keyboard shortcuts can be remapped or turned off
- Orientation — content isn't locked to portrait or landscape
- Input purpose — form fields identify their purpose (e.g., name, email)
- Consistent navigation across pages
- Consistent identification of components
- Error suggestion — tell users how to fix mistakes
- Error prevention for legal/financial submissions
- Focus visible — keyboard focus indicator is visible
- Language of page is set in code
- Language of parts is set in code
- Status messages don't disrupt screen reader focus

level-aaa-criteria:
Heading: Sidebar: Level AAA Success Criteria

- **Sign Language (Pre-recorded):** Provide sign language interpretation to convey information of the audio content to people who are deaf or hard of hearing
- **Media Alternative (Pre-recorded):** Time-based media should be provided with an alternative to make it accessible to individuals whose vision is too poor to reliably read captions and whose hearing is too poor to reliably hear dialogue and audio descriptions.
- **Visual Presentation:** Provide multiple visual presentation options for blocks of text to users
- **No Timing:** Reduce the appearance of content that requires interactions with a set time limit.
- **Location:** Provide users a way to align themselves within a set of web pages, a website, or a web application and find related information.

sign-language-interpretation:
Heading: Sidebar: Sign language in UNESCO videos

![Screenshot of a UNESCO video showing a presenter with an American Sign Language interpreter inset and open captions.](/assets/primer-photos/accessibility/accessibilityStandards/unesco-accessible-video-asl-captions.jpg)

_The photo is a screenshot of the video playing at 1.00 minute._

While Level AA requires audio descriptions for all pre-recorded video content so that blind or low-vision users can fully follow along, Level AAA calls for a more inclusive experience for users. This master class from UNESCO on “[Making Video Content Accessible (American Sign Language)](https://www.youtube.com/watch?v=pGVaCn1JSvA)” is an example of a video that has both captioning and contains American Sign Language interpretation. In the lesson, they also highlight other best practices for making inclusive videos: closed captioning and subtitling, use of multiple languages, program guides, legible fonts, and high contrast colors.
