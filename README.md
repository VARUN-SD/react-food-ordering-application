**Food Ordering App**

A responsive food-ordering web application built with React. The app lets users explore restaurants, search and filter listings, view restaurant menus, and manage a shopping cart with quantity controls.

=>Features:

Restaurant discovery:

- Fetches restaurant data from the Namaste Dev restaurant API.
- Displays restaurant cards with name, cuisine, rating, and cost-for-two information.
- Search restaurants by name.
- Filter restaurants using the Top Rated Restaurants option.
- Load more restaurants when additional listings are available.
- Shows shimmer placeholders while restaurant data is loading.
- Displays a helpful offline message when the device has no internet connection.
- Provides a fallback experience for missing restaurant images.
  
Restaurant menu:
- Uses dynamic restaurant routes (/restaurants/:resId) to show the selected restaurant.
- Fetches menu data for the selected restaurant.
- Displays restaurant details such as name, cuisines, and cost information.
- Groups menu items into expandable/collapsible categories.
- Uses a controlled accordion: the parent manages the active category, and the user can collapse all categories.
- Shows menu item names, descriptions, prices, and images when available.
  
Cart and order management:
- Add menu items to the cart.
- Increase the quantity when the same item is added again instead of creating duplicate cart entries.
- Update item quantities with plus and minus controls.
- Remove items and clear the entire cart.
- Calculates item totals and the overall bill from item prices and quantities.
- Displays an empty-cart state when no items have been added.
- Prevents items from different restaurants from being mixed in one cart. When a user tries to add food from another restaurant, the app provides a clear-cart-and-add flow.
  
Navigation and user experience:
- Uses React Router for client-side navigation.
- Includes Home, About, Contact, Restaurant Menu, and Cart views.
- Uses a shared layout with a header and nested route content.
- Displays the cart item count in the header.
- Includes a login button UI.
- Uses lazy loading for the About and Contact pages to reduce the initial bundle.
- Includes an error route for unknown or failed routes.
- Uses responsive Tailwind CSS styling for different screen sizes.
  
Reusable React patterns:
- Custom hook: useOnlineStatus tracks the browser's online/offline state.
- Higher-order component: withVegLabel adds a vegetarian label to eligible restaurant cards.
- Controlled components: search and accordion behavior are driven by React state.
- Reusable components: restaurant cards, shimmer UI, restaurant categories, menu item lists, and shared layout components.
  
State management:
- Uses Redux Toolkit to manage cart state centrally.
- Uses a cart slice for actions such as adding items, removing items, and clearing the cart.
- Uses React Redux selectors and dispatch to read and update the cart.
  
Testing:
- Includes Jest and React Testing Library for component testing.
