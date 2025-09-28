

# **Nuxt UI Framework: Component Architecture and Specification**

## **Section 1: Foundational Principles and Architectural Mandate**

This document provides the official technical specification for the Nuxt UI (Nui) framework. It serves as the definitive blueprint for the development team, outlining the architectural principles, API contracts, and component specifications required to build a robust, maintainable, and highly customizable UI library. The framework's design is derived from a comprehensive analysis of the Tailwind Plus component library, augmented with best practices from the modern web development ecosystem. Adherence to these principles is mandatory to ensure the quality, consistency, and long-term success of the project.

### **1.1. The Headless-First Architecture: A Mandate for Separation of Concerns**

The most critical architectural decision for the Nui framework is the adoption of a "headless-first" methodology. This approach dictates a strict separation between a component's logic, state management, and accessibility features from its visual presentation. An analysis of the Tailwind Plus component library reveals that its interactive React and Vue components are explicitly "powered by Headless UI — a library of unstyled components we designed to integrate perfectly with Tailwind CSS".1 This is not a coincidental choice but a fundamental design principle that acknowledges the symbiotic relationship between utility-first CSS and component architecture.

Traditional UI libraries often bundle functionality and opinionated styling into a single, monolithic unit. This tight coupling frequently leads to a frustrating developer experience, where engineers must write complex CSS overrides to fight the library's default styles—a process that can devolve into creating a "workaround on top of a workaround".3 Such a paradigm is fundamentally incompatible with a utility-first framework like Tailwind CSS, which is designed to give developers granular control over styling directly in the markup. Attempting to use pre-styled components with Tailwind would result in specificity wars, bloated stylesheets, and a brittle codebase.

The headless approach resolves this conflict entirely. Libraries like Headless UI provide a set of "completely unstyled, fully accessible UI components" that deliver robust functionality without imposing any design decisions.4 They handle the complex, error-prone aspects of component development, such as state management, keyboard navigation, focus trapping, and the correct application of ARIA attributes.7 This allows the Nui framework to focus exclusively on its presentation layer—applying Tailwind CSS utility classes to these functional primitives. The choice of Tailwind CSS, therefore, does not merely

*allow* for a headless architecture; it *mandates* it for a clean, maintainable, and effective implementation.

**Directive:** The Nui framework will formally adopt a headless-first architecture. All components that require JavaScript for interactivity (e.g., modals, dropdowns, select menus, tabs) **must** be implemented as thin presentation wrappers around the corresponding primitives from the @headlessui/vue library. The primary responsibility of a Nui component will be to apply default Tailwind CSS classes, manage visual variants, and project user-provided content via slots into the underlying headless primitives. This ensures that the framework inherits a foundation of production-ready, fully accessible logic, freeing developers to focus on styling and composition.

### **1.2. The Utility-First Styling Contract: An API for Visual Customization**

A successful component library must strike a balance between providing sensible, aesthetically pleasing defaults and offering a powerful, intuitive API for customization. The vanilla HTML examples from Tailwind Plus provide a model for this, offering comments that explain "what classes you need to use for different states (like a toggle switch being on or off)".1 This implies a clear contract for how styling is applied and modified. The Nui framework will formalize this concept into a multi-layered styling API designed for both flexibility and maintainability.

A simple class prop is often sufficient for minor, one-off adjustments, such as adding margin or changing a background color on a component's root element. However, this approach becomes unwieldy and fragile when deeper customization is required. For instance, if a developer needs to alter the styling of an internal element within a complex component—such as the padding on an icon inside a button or the color of an active tab indicator—passing a single, monolithic class string is not a viable solution. It breaks encapsulation and makes the component's internal structure a part of its public API, which is brittle and prone to breaking with future updates.

To address this, the Nui framework will implement a more structured and robust system for deep customization. This approach provides a clear and predictable API for developers to modify any part of a component's visual appearance without resorting to ejecting from the component or writing fragile CSS overrides. This creates a powerful, multi-layered system that caters to the full spectrum of customization needs. Simple overrides are handled elegantly with the standard class prop, while deep, structural modifications are managed through the ui prop. This provides a necessary "escape hatch" for advanced customization without compromising the component's integrity or the developer's experience.

**Directive:** All Nui components will expose two primary props for styling customization:

1. **class (String):** This standard prop will be used to append Tailwind CSS utility classes to the root element of the component. It is intended for simple, direct overrides and additions.  
2. **ui (Object):** This prop provides a structured object that allows for the deep overriding of default Tailwind CSS classes for every distinct internal element of a component. The object's keys will map to named parts of the component's template (e.g., wrapper, trigger, panel, item). This ui prop will be deeply merged with a base configuration, allowing for customization at three levels: globally (via a framework configuration file), per-component (via the prop), and by variant.  
3. **Variant and Size Props:** Standard props such as variant="primary" or size="lg" will be implemented. These will not contain logic themselves but will map to predefined sets of classes within the component's base configuration, which can in turn be overridden via the ui prop.

### **1.3. Accessibility as a Core Feature, Not an Afterthought**

Web accessibility is a non-negotiable requirement for modern application development. In the Nui framework, accessibility will be treated as a core feature, integrated from the ground up, rather than an afterthought. The mandated use of Headless UI is central to this commitment. The library is repeatedly described as "fully accessible" 4, and it is engineered to handle the most complex accessibility challenges out of the box. This includes critical interactions such as "focus management, keyboard navigation, event listeners, accessibility attributes, valid markup and screen reader support".8

By building upon this foundation, the Nui framework inherits a robust, pre-audited accessibility layer for all its interactive components. This significantly reduces the development burden and the risk of introducing accessibility violations. The responsibility of the Nui presentation layer is to ensure that the styling and structure applied via Tailwind CSS do not break, obscure, or interfere with the inherited accessibility features. For example, keyboard navigation patterns provided by Headless UI (such as using arrow keys to navigate dropdown menus, or the Tab and Esc keys to manage modal dialogs) must remain fully functional and intuitive.

**Directive:** All components developed for the Nui framework must adhere to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. The specification for each interactive component will include a dedicated "Accessibility Implementation" section. This section will detail the ARIA roles, states, and properties that are automatically managed by the underlying headless primitive. The Nui component's implementation must preserve this accessibility tree. Any custom interactive elements not based on a headless primitive must be manually implemented to the same rigorous accessibility standards.

### **1.4. API Consistency and Naming Conventions**

A predictable and consistent API is paramount for creating a positive developer experience. Developers should be able to anticipate prop and event names across the component library without constant reference to documentation, which accelerates development and reduces cognitive load. The component landscape identified in the research contains varied terminology (e.g., "Modal Dialogs," "Drawers," "Select Menus") 2, which must be standardized into a single, cohesive system for the Nui framework.

**Directive:** The following naming and API conventions will be strictly enforced across the entire Nui component library:

* **Component Naming:** All component file names and registration names will use PascalCase, prefixed with Nui to provide a clear namespace and prevent conflicts with other libraries or standard HTML elements. Examples: NuiButton.vue, NuiModal.vue, NuiInput.vue.  
* **Prop Naming:** All prop names will use camelCase. Examples: modelValue, isDisabled, leadingIcon, helpText.  
* **Two-Way Binding:** Components that support two-way data binding via v-model **must** use the standard Vue 3 convention. They will accept a modelValue prop and emit an @update:modelValue event to signal changes.  
* **Event Naming:** Custom event names will be emitted in kebab-case. Events that signify a user action should be named with a verb (e.g., @close, @submit, @select). Events that signify a state change for a prop not covered by v-model should follow the @update:propName pattern (e.g., @update:page).

## **Section 2: Component Specification Catalogue**

This section contains the detailed technical specifications for every component within the Nuxt UI (Nui) framework. The components are organized into functional categories derived from the Tailwind Plus UI Blocks structure.2 Each specification serves as a blueprint for implementation, detailing the component's purpose, its underlying headless primitive, its public API (props and slots), and examples of its usage.

### **2.0. Master Component Inventory**

The following table provides a high-level overview of the entire Nui component library. It serves as a project roadmap, outlining the scope of the framework, establishing implementation priorities, and reinforcing the connection between our presentation components and their headless foundations.

| Component Name | Category | Underlying Headless UI Primitive | Implementation Priority | Notes |
| :---- | :---- | :---- | :---- | :---- |
| NuiButton | Elements | n/a | High | Core interactive element. |
| NuiBadge | Elements | n/a | High | Simple, non-interactive status indicator. |
| NuiAvatar | Elements | n/a | High | Used for user profile representation. |
| NuiDropdown | Elements | Menu, MenuButton, MenuItems, MenuItem | High | Essential for action menus and navigation. |
| NuiButtonGroup | Elements | n/a | Medium | Visual grouping for related buttons. |
| NuiInput | Forms | n/a | High | Base component for text-based inputs. |
| NuiTextarea | Forms | n/a | High | For multi-line text input. |
| NuiSelect | Forms | Listbox, ListboxButton, ListboxOptions, ListboxOption | High | Custom, accessible select/dropdown control. |
| NuiRadioGroup | Forms | RadioGroup, RadioGroupLabel, RadioGroupOption | High | Accessible and stylable radio button group. |
| NuiCheckbox | Forms | n/a | High | Standard checkbox with v-model support. |
| NuiToggle | Forms | Switch, SwitchGroup, SwitchLabel | High | Accessible toggle/switch component. |
| NuiModal | Overlays | Dialog, DialogPanel, DialogTitle, TransitionRoot | High | For critical alerts and user flows. |
| NuiSlideover | Overlays | Dialog, DialogPanel, DialogTitle, TransitionRoot | High | A drawer/off-canvas panel. |
| NuiToast | Overlays | n/a | Medium | Requires a global provider for management. |
| NuiPopover | Overlays | Popover, PopoverButton, PopoverPanel | Medium | For displaying non-critical information. |
| NuiCard | Layout | n/a | High | Fundamental content container. |
| NuiContainer | Layout | n/a | High | Manages page width and padding. |
| NuiDivider | Layout | n/a | High | Visual separator for content. |
| NuiStackedLayout | Layout | n/a | Medium | Application shell with a top navbar. |
| NuiSidebarLayout | Layout | n/a | Medium | Application shell with a side navigation panel. |
| NuiTable | Data Display | n/a | Medium | For displaying tabular data. |
| NuiDescriptionList | Data Display | n/a | Medium | For key-value pair data display. |
| NuiStats | Data Display | n/a | Low | For displaying key metrics. |
| NuiCalendar | Data Display | n/a | Low | Display-only calendar view. |
| NuiTabs | Navigation | TabGroup, TabList, Tab, TabPanels, TabPanel | Medium | For sectioning content. |
| NuiPagination | Navigation | n/a | Medium | For navigating paginated data sets. |
| NuiBreadcrumbs | Navigation | n/a | Low | Positional navigation element. |
| NuiVerticalNav | Navigation | n/a | Low | Vertical navigation list for sidebars. |

### **2.1. Elements (Priority: High)**

Elements are the fundamental building blocks of any user interface, providing the primary means of interaction and information display. This category includes components such as buttons, badges, and dropdowns.

#### **Detailed Specification: Dropdown (NuiDropdown)**

* **Description:** The NuiDropdown component renders a trigger element (typically a button) that, when activated, displays a panel of actions, links, or other content in a temporary overlay. It is essential for creating compact navigation and action menus.  
* **Headless Primitive:** This component will be a wrapper around the Menu, MenuButton, MenuItems, and MenuItem components from @headlessui/vue.5 This ensures that all complex interactions, including keyboard navigation (Arrow keys,  
  Enter, Esc), focus management, and ARIA attributes (aria-haspopup, aria-expanded), are handled correctly and accessibly out of the box.  
* **Props API:**

| Prop Name | Vue Type | Default | Description |
| :---- | :---- | :---- | :---- |
| as | String | 'div' | The root HTML element to render for the wrapper. |
| mode | String | 'click' | Defines the trigger mechanism. Accepts 'click' or 'hover'. |
| disabled | Boolean | false | If true, the trigger button will be disabled and the dropdown cannot be opened. |
| placement | String | 'bottom-end' | Controls the position of the dropdown panel relative to the trigger. Accepts values like 'bottom-start', 'top-end', etc. |
| ui | Object | {...} | Provides an object for deep style customization of the component's internal parts: wrapper, trigger, panel, and item. |

* **Slots:**  
  * **trigger:** This scoped slot is used to define the content of the trigger element. It receives the open state (Boolean) as a slot prop, allowing for dynamic styling of the trigger based on whether the dropdown is open or closed.  
  * **default:** This is the main slot for the dropdown's content. It should contain a series of NuiDropdownItem components or other custom content to be displayed within the panel.  
* **Styling and States:** The component will leverage the open state provided by Headless UI to conditionally apply Tailwind CSS classes for visibility (e.g., opacity-100, opacity-0). The panel's appearance and disappearance will be animated using @headlessui/vue's built-in Transition component, with default classes for a smooth scale-and-fade effect.  
* **Accessibility Implementation:** By using the Menu primitive, NuiDropdown inherits a complete and robust accessibility implementation. This includes:  
  * Automatic management of aria-haspopup="true" and aria-expanded attributes on the trigger.  
  * Full keyboard navigation within the menu items using Up/Down arrow keys.  
  * Closing the menu with the Esc key.  
  * Activating an item with Enter or Space.  
  * Correct focus trapping and restoration upon closing.  
* **Composition Example (Nuxt/Vue):**  
  Code snippet  
  \<template\>  
    \<NuiDropdown placement="bottom-end"\>  
      \<template \#trigger="{ open }"\>  
        \<NuiButton  
          label="Options"  
          :variant="open? 'solid' : 'outline'"  
          trailing-icon="heroicons:chevron-down-20-solid"  
        /\>  
      \</template\>

      \<NuiDropdownItem label="View Profile" @click="onViewProfile" /\>  
      \<NuiDropdownItem label="Settings" @click="onGoToSettings" /\>  
      \<NuiDropdownItem label="Sign Out" color="danger" @click="onSignOut" /\>  
    \</NuiDropdown\>  
  \</template\>

### **2.2. Forms (Priority: High)**

Form components are essential for any application that requires user input. This category includes everything from simple text inputs and checkboxes to more complex, custom-styled controls like select menus and radio groups.

The implementation of complex form controls presents significant accessibility challenges. Creating custom select menus or radio groups from scratch requires careful management of focus, keyboard events (like arrow keys and spacebar), and a complex set of ARIA states (aria-checked, aria-activedescendant, aria-labelledby). Failure to implement these correctly can render a form unusable for users relying on assistive technologies.

To mitigate this risk and ensure robust accessibility, the Nui framework will leverage Headless UI primitives for its most complex form controls. Specifically, NuiSelect will be built upon the Listbox primitive, NuiRadioGroup will use the RadioGroup primitive, and NuiToggle will use the Switch primitive.6 This strategy offloads the most difficult and error-prone aspects of form control development, allowing the Nui implementation to focus on providing a flexible and powerful styling API. The specifications for these components will detail how props for visual states, such as

error, helpText, leadingIcon, and trailingIcon, are implemented structurally and visually around these headless cores.

### **2.3. Data Display (Priority: Medium)**

Data display components are used to present information to the user in a structured and readable format. This category includes tables, description lists, and statistical displays.

The specification for NuiTable will be particularly detailed. It will define props to control common visual variations, such as striped for alternating row colors and hoverable for highlighting rows on mouseover. The component will use a slot-based API to allow for maximum flexibility in rendering. It will expose named slots for thead, tbody, and tfoot, enabling developers to define custom headers and footers. Furthermore, a scoped slot for individual table cells will be provided to allow for custom rendering logic, such as formatting data or adding interactive elements within a cell. The NuiCalendar component will initially be specified as a display-only component for showing dates, with interactivity for date selection marked as a potential future enhancement.

### **2.4. Overlays (Priority: High)**

Overlays are components that appear on top of the main application UI, typically to demand user attention or provide contextual information. This category includes modals, slide-over panels (drawers), and notifications.

While visually distinct, components like modals and slide-overs share a significant amount of underlying logic. They must be rendered conditionally, trap user focus within their boundaries, close when the Esc key is pressed or when a user clicks outside, and prevent scrolling on the background content. Implementing this logic correctly and accessibly is complex.

Headless UI provides the Dialog primitive, which handles all of this shared logic flawlessly.6 The Nui framework will leverage this primitive as the foundation for both

NuiModal and NuiSlideover. The primary difference between these two components will be their styling and the Tailwind CSS classes applied to their Transition components—NuiModal will use a scale-and-fade animation, while NuiSlideover will use a slide-in-from-the-edge animation. By sharing the same logical core, their public APIs can be nearly identical, featuring v-model for controlling the open/closed state and a @close event for signaling dismissal. This promotes code reuse, reduces the maintenance burden, and creates a consistent and predictable developer experience.

### **2.5. Navigation (Priority: Medium)**

Navigation components are crucial for guiding users through an application or website. This category includes navbars, pagination controls, tabs, and breadcrumbs.

The NuiTabs component, used for organizing content into distinct sections, will be built upon the Headless UI TabGroup primitive. This foundation provides full accessibility out of the box, including keyboard navigation between tabs using the arrow keys and selecting a tab with Space or Enter. The specification for NuiTabs will detail a slot-based API. A tabs slot will be used to define the list of NuiTab trigger elements, and a default or panels slot will contain the corresponding NuiTabPanel components. The component will manage the state internally, ensuring that only the content for the currently active tab is visible.

### **2.6. Layout (Priority: High)**

Layout components provide the structural foundation for organizing content on a page. These components are typically non-interactive and do not require a headless primitive. Their primary role is to create consistent spacing, alignment, and visual hierarchy.

This category includes NuiContainer, which constrains content to a maximum width for readability on large screens; NuiCard, a versatile container with distinct sections for a header, body, and footer; and NuiDivider, a simple visual separator. The specifications for these components will focus on defining the props that control their structural variations (e.g., NuiContainer's constrained prop) and the named slots available for content projection (e.g., NuiCard's header, body, and footer slots). Also included are application shells like NuiStackedLayout and NuiSidebarLayout, which provide common top-level page structures.

## **Section 3: Recommended Framework Extensions**

To ensure the Nui framework is truly comprehensive and competitive, it is prudent to look beyond the core component set offered by Tailwind Plus. An analysis of the broader Tailwind CSS ecosystem, including popular libraries like Flowbite 9 and component collections on platforms like Creative Tim 10, reveals several high-utility components that are consistently in demand by developers.

Including these components from the outset will elevate the Nui framework from a good library to a great one. It will address common developer needs proactively, preventing teams from having to build these components from scratch or introduce third-party dependencies that may not align with our architectural principles. This foresight will solidify the framework's value proposition and maintain the integrity of the design system.

### **3.2. Proposed Component Additions**

The following components are recommended for inclusion in the Nui framework's roadmap.

* **Skeleton (NuiSkeleton) (Priority: Medium)**  
  * **Source of Inspiration:** Identified as a key component in libraries such as Flowbite.9  
  * **Justification:** Skeleton loaders are essential for modern user experiences. They provide a visual placeholder for content that is loading, which improves perceived performance, prevents jarring layout shifts as data arrives, and gives users a sense of progress. A NuiSkeleton component is a critical tool for building polished, professional-grade applications.  
  * **Specification Outline:** The component will be specified with props to control its shape (text, circle, rectangle) and animation style (pulse, wave). It will be designed to automatically match the dimensions of the content it is replacing.  
* **Stepper (NuiStepper) (Priority: Low)**  
  * **Source of Inspiration:** A common component found in comprehensive UI kits like Flowbite.9  
  * **Justification:** Steppers are crucial for guiding users through ordered, multi-step processes, such as an e-commerce checkout, a multi-part form, or an application onboarding flow. They provide clear visual feedback on the user's progress and what steps remain.  
  * **Specification Outline:** The specification will define a slot-based API where each child element represents a step. The NuiStepper will manage the current step state and provide props for controlling orientation (horizontal or vertical) and visual styles for completed, active, and upcoming steps.  
* **KBD (Keyboard Input) (NuiKbd) (Priority: Low)**  
  * **Source of Inspiration:** A utility component offered by Flowbite.9  
  * **Justification:** While simple, the NuiKbd component is highly effective for improving application usability, particularly for power users. It provides a stylistically distinct way to display keyboard shortcuts within documentation, command palettes, tooltips, or menus. This small addition can significantly enhance the clarity of instructions involving keyboard interaction.  
  * **Specification Outline:** The specification will define props for size and color, allowing it to be visually consistent with the surrounding text while remaining distinct.  
* **Timeline (NuiTimeline) (Priority: Low)**  
  * **Source of Inspiration:** A popular component pattern found in collections on Creative Tim.10  
  * **Justification:** A timeline is the ideal component for displaying a series of events in chronological order. Common use cases include activity feeds, version histories, order tracking updates, or project roadmaps. Providing a dedicated NuiTimeline component enables developers to build these features quickly and consistently.  
  * **Specification Outline:** The specification will detail a parent NuiTimeline component and a child NuiTimelineItem component. The item component will have named slots for an icon, a timestamp, a title, and body content, allowing for rich and flexible event descriptions.

#### **Works cited**

1. Tailwind Plus \- Official Tailwind UI Components & Templates, accessed September 23, 2025, [https://tailwindcss.com/plus](https://tailwindcss.com/plus)  
2. Tailwind CSS Components \- Tailwind Plus, accessed September 23, 2025, [https://tailwindcss.com/plus/ui-blocks](https://tailwindcss.com/plus/ui-blocks)  
3. Headless UI \- a great components library for Vue & React \- DEV Community, accessed September 23, 2025, [https://dev.to/jacobandrewsky/headless-ui-a-great-components-library-for-vue-react-4k35](https://dev.to/jacobandrewsky/headless-ui-a-great-components-library-for-vue-react-4k35)  
4. tailwindlabs/headlessui: Completely unstyled, fully accessible UI components, designed to integrate beautifully with Tailwind CSS. \- GitHub, accessed September 23, 2025, [https://github.com/tailwindlabs/headlessui](https://github.com/tailwindlabs/headlessui)  
5. How to use Headless UI and daisyUI together?, accessed September 23, 2025, [https://daisyui.com/blog/how-to-use-headless-ui-and-daisyui/](https://daisyui.com/blog/how-to-use-headless-ui-and-daisyui/)  
6. Headless UI \- Unstyled, fully accessible UI components, accessed September 23, 2025, [https://headlessui.com/](https://headlessui.com/)  
7. can someone explain in layman terms what is headless UI? \- Hacker News, accessed September 23, 2025, [https://news.ycombinator.com/item?id=29116806](https://news.ycombinator.com/item?id=29116806)  
8. Headless components in React and why I stopped using a UI library for our design system | by Nir Ben-Yair | Medium, accessed September 23, 2025, [https://medium.com/@nirbenyair/headless-components-in-react-and-why-i-stopped-using-ui-libraries-a8208197c268](https://medium.com/@nirbenyair/headless-components-in-react-and-why-i-stopped-using-ui-libraries-a8208197c268)  
9. Flowbite \- Build websites even faster with components on top of Tailwind CSS, accessed September 23, 2025, [https://flowbite.com/](https://flowbite.com/)  
10. Tailwind CSS Components \- 600+ Free Examples and Templates \- Creative Tim, accessed September 23, 2025, [https://www.creative-tim.com/twcomponents](https://www.creative-tim.com/twcomponents)  
11. 51+ Tailwind CSS list \- Free and Premium Components Collection. \- Creative Tim, accessed September 23, 2025, [https://www.creative-tim.com/twcomponents/components/list](https://www.creative-tim.com/twcomponents/components/list)