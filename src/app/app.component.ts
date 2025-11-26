import { Component } from '@angular/core';


type RewardItem = {
  pk: number;
  name: string;
  points: number;
  display_img_url: string;
  quantity: number | null;
  valid_until: string | null;
  low_quantity: number | null;
};

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Rewards Listing';

  placeholder = 'assets/placeholder.png';

  searchText: string = '';
  isSortPanelOpen = false;
  sortMode: 'a-z' | 'z-a' | 'none' = 'none';

  categories = [
    'All',
    'Health',
    'Wellness',
    'Electronics',
    'Home',
    'Gift Cards',
    'Other'
  ];
  today: Date = new Date();

  items: RewardItem[] = [
    { pk: 987, name: 'Reward Alpha', points: 150, display_img_url: 'assets/avatar.png', quantity: 14, valid_until: '2024-12-31T00:00:00', low_quantity: 10 },
    { pk: 988, name: 'Demo reward for Purchase Price', points: 299, display_img_url: 'assets/avatar.png', quantity: 3, valid_until: '2025-05-30T00:00:00', low_quantity: 5 },
    { pk: 989, name: 'Zeta Fitness Band', points: 1200, display_img_url: 'assets/avatar.png', quantity: 0, valid_until: '2025-01-01T00:00:00', low_quantity: 5 },
    { pk: 990, name: 'Gamma Gift Card', points: 500, display_img_url: 'assets/avatar.png', quantity: 20, valid_until: null, low_quantity: 3 },
    { pk: 991, name: 'Beta Water Bottle', points: 200, display_img_url: 'assets/avatar.png', quantity: 8, valid_until: '2024-10-01T00:00:00', low_quantity: 10 },
    { pk: 992, name: 'Omega Headphones', points: 2400, display_img_url: 'assets/avatar.png', quantity: 2, valid_until: null, low_quantity: 4 },
    { pk: 993, name: 'Apple Gift Card', points: 1000, display_img_url: 'assets/avatar.png', quantity: null, valid_until: '2025-12-31T00:00:00', low_quantity: null },
    { pk: 994, name: 'Delta Yoga Mat', points: 350, display_img_url: 'assets/avatar.png', quantity: 12, valid_until: '2024-11-11T00:00:00', low_quantity: 5 },
    { pk: 995, name: 'Epsilon Smartwatch', points: 3000, display_img_url: 'assets/avatar.png', quantity: 1, valid_until: '2025-06-01T00:00:00', low_quantity: 2 },
    { pk: 996, name: 'Kappa Coffee Mug', points: 80, display_img_url: 'assets/avatar.png', quantity: 7, valid_until: null, low_quantity: 5 }
  ];

  get filteredItems(): RewardItem[] {
    let list = this.items.filter(i => {
      const s = this.searchText.trim().toLowerCase();
      if (!s) return true;
      return i.name.toLowerCase().includes(s);
    });

    if (this.sortMode === 'a-z') {
      list = list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortMode === 'z-a') {
      list = list.sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }

  toggleSortPanel() {
    this.isSortPanelOpen = !this.isSortPanelOpen;
  }

  applySort(mode: 'a-z' | 'z-a' | 'none') {
    this.sortMode = mode;
  }

  imgSrc(item: RewardItem): string {
    return item.display_img_url && item.display_img_url.trim() ? item.display_img_url : this.placeholder;
  }

  badgeInfo(item: RewardItem): { type: 'high' | 'out' | 'none', text?: string } {
    if (item.quantity === 0) {
      return { type: 'out', text: 'Out of Stock' };
    }
    if (item.quantity != null && item.low_quantity != null && item.quantity <= item.low_quantity) {
      return { type: 'high', text: `ON High Demand (Only ${item.quantity} rewards left)` };
    }
    return { type: 'none' };
  }

}
