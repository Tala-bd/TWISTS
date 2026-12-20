const availableItems = document.getElementById("available-items");
const availableEmpty = document.getElementById("available-empty");
const bagEmpty = document.getElementById("bag-empty");
const bagItems = document.getElementById("bag-items");
const itemCount = document.getElementById("item-count");
const itemCapacity = document.getElementById("item-capacity");
const bagCapacityNote = document.getElementById("bag-capacity-note");
const bagPanel = document.getElementById("bag-panel");
const bagFullBanner = document.getElementById("bag-full-banner");
const statusMessage = document.getElementById("status-message");

const BASE_BAG_CAPACITY = 5;
const SCROLL_BONUS_SLOTS = 2;
const STORAGE_SCROLL_NAME = "Storage Scroll";

// Return true when the Storage Scroll is already packed in the bag.
function bagHasStorageScroll() {
  return Array.from(bagItems.children).some(function (itemCard) {
    return itemCard.dataset.itemName === STORAGE_SCROLL_NAME;
  });
}

// The bag holds 5 items, or 7 when the Storage Scroll is packed.
function getBagCapacity() {
  if (bagHasStorageScroll()) {
    return BASE_BAG_CAPACITY + SCROLL_BONUS_SLOTS;
  }

  return BASE_BAG_CAPACITY;
}

// Decide whether a clicked supply can still fit in the bag.
function canPackItem(itemCard) {
  const packedCount = bagItems.children.length;
  const packingScroll = itemCard.dataset.itemName === STORAGE_SCROLL_NAME;
  const capacityAfterPack = packingScroll
    ? BASE_BAG_CAPACITY + SCROLL_BONUS_SLOTS
    : getBagCapacity();

  return packedCount < capacityAfterPack;
}

// Move a clicked available item into the bag, then refresh the counter and message.
function moveItemToBag(itemCard) {
  const itemName = itemCard.dataset.itemName;

  if (!canPackItem(itemCard)) {
    showBagFullFeedback();
    updateFeedback(itemName, "full");
    return;
  }

  itemCard.classList.add("in-bag");
  itemCard.setAttribute("aria-label", "Return " + itemName + " to available items");

  bagItems.appendChild(itemCard);
  updateBagDisplay();
  updateAvailableDisplay();
  updateFeedback(itemName, "packed");
}

// Move a clicked bag item back to the available items area.
function moveItemToAvailable(itemCard) {
  const itemName = itemCard.dataset.itemName;
  const packedCount = bagItems.children.length;

  // Keep the scroll packed if removing it would drop capacity below the current load.
  if (
    itemName === STORAGE_SCROLL_NAME &&
    packedCount - 1 > BASE_BAG_CAPACITY
  ) {
    updateFeedback(itemName, "scroll-locked");
    return;
  }

  itemCard.classList.remove("in-bag");
  itemCard.setAttribute("aria-label", "Pack " + itemName + " into the bag");

  insertAvailableItem(itemCard);
  updateBagDisplay();
  updateAvailableDisplay();
  updateFeedback(itemName, "returned");
}

// Put a returned item back in its original place on the supply table.
function insertAvailableItem(itemCard) {
  const itemOrder = Number(itemCard.dataset.itemOrder);
  const availableCards = Array.from(availableItems.children);
  const nextCard = availableCards.find(function (card) {
    return Number(card.dataset.itemOrder) > itemOrder;
  });

  if (nextCard) {
    availableItems.insertBefore(itemCard, nextCard);
  } else {
    availableItems.appendChild(itemCard);
  }
}

// Show the empty bag message or the packed item cards.
function updateBagDisplay() {
  const packedCount = bagItems.children.length;
  const capacity = getBagCapacity();
  const bagIsEmpty = packedCount === 0;

  bagEmpty.hidden = !bagIsEmpty;
  bagItems.hidden = bagIsEmpty;
  itemCount.textContent = String(packedCount);
  itemCapacity.textContent = "/ " + capacity;

  if (bagHasStorageScroll()) {
    bagCapacityNote.textContent = "Storage Scroll active: the bag holds 7 items.";
  } else {
    bagCapacityNote.textContent =
      "The bag holds 5 items. A Storage Scroll raises that to 7.";
  }

  if (packedCount < capacity) {
    bagFullBanner.hidden = true;
    bagPanel.classList.remove("shake");
  }
}

// Shake the bag and show a Bag full message when another item cannot fit.
function showBagFullFeedback() {
  bagFullBanner.hidden = false;
  bagPanel.classList.remove("shake");
  void bagPanel.offsetWidth;
  bagPanel.classList.add("shake");
}

// Show a short note when every available item has been packed.
function updateAvailableDisplay() {
  const hasAvailableItems = availableItems.children.length > 0;
  availableItems.hidden = !hasAvailableItems;
  availableEmpty.hidden = hasAvailableItems;
}

// Update the status bar after an item is packed, returned, or blocked.
function updateFeedback(itemName, action) {
  const packedCount = bagItems.children.length;
  const capacity = getBagCapacity();
  const itemWord = packedCount === 1 ? "item" : "items";

  if (action === "full") {
    statusMessage.textContent =
      "Bag full. The bag can hold " +
      capacity +
      " items. Return an item to make space.";
    return;
  }

  if (action === "scroll-locked") {
    statusMessage.textContent =
      "Keep the Storage Scroll packed until the bag has 5 items or fewer.";
    return;
  }

  if (action === "returned") {
    if (packedCount === 0) {
      statusMessage.textContent =
        itemName + " returned to available items. The bag is empty.";
      return;
    }

    statusMessage.textContent =
      itemName +
      " returned to available items. " +
      packedCount +
      " " +
      itemWord +
      " still in the bag.";
    return;
  }

  statusMessage.textContent =
    itemName +
    " packed into the bag. " +
    packedCount +
    " / " +
    capacity +
    " slots filled.";
}

// Pack an item from the available area, or return it from the bag.
function handleItemChoice(itemCard, itemArea) {
  if (itemArea === availableItems) {
    moveItemToBag(itemCard);
    return;
  }

  moveItemToAvailable(itemCard);
}

// Listen for clicks and keyboard use on both the supply table and the bag.
function setupItemClicks() {
  const itemAreas = [availableItems, bagItems];

  itemAreas.forEach(function (itemArea) {
    itemArea.addEventListener("click", function (event) {
      const itemCard = event.target.closest(".item-card");
      if (!itemCard || !itemArea.contains(itemCard)) {
        return;
      }
      handleItemChoice(itemCard, itemArea);
    });

    itemArea.addEventListener("keydown", function (event) {
      if (event.key !== "Enter" && event.key !== " ") {
        return;
      }

      const itemCard = event.target.closest(".item-card");
      if (!itemCard || !itemArea.contains(itemCard)) {
        return;
      }

      event.preventDefault();
      handleItemChoice(itemCard, itemArea);
    });
  });
}

setupItemClicks();
updateBagDisplay();
