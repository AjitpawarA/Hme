import { useEffect } from 'react';

interface PageHeadProps {
  title?: string;
}

export function PageHead({ title = "HME's Berrysland - Fresh Fruits Delivered" }: PageHeadProps) {
  useEffect(() => {
    // Set page title
    document.title = title;

    // Create or update favicon
    let link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
    
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }

    // Create strawberry favicon using SVG data URL
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <!-- Strawberry body -->
        <ellipse cx="50" cy="58" rx="35" ry="38" fill="#E53935"/>
        
        <!-- Leaf stems -->
        <path d="M 35 25 Q 30 20 25 22" stroke="#2E7D32" stroke-width="2" fill="none"/>
        <path d="M 40 22 Q 38 16 35 15" stroke="#2E7D32" stroke-width="2" fill="none"/>
        <path d="M 50 20 Q 50 12 50 8" stroke="#2E7D32" stroke-width="2" fill="none"/>
        <path d="M 60 22 Q 62 16 65 15" stroke="#2E7D32" stroke-width="2" fill="none"/>
        <path d="M 65 25 Q 70 20 75 22" stroke="#2E7D32" stroke-width="2" fill="none"/>
        
        <!-- Leaves -->
        <ellipse cx="32" cy="25" rx="8" ry="5" fill="#4CAF50" transform="rotate(-20 32 25)"/>
        <ellipse cx="42" cy="22" rx="7" ry="4" fill="#4CAF50" transform="rotate(-10 42 22)"/>
        <ellipse cx="50" cy="20" rx="8" ry="5" fill="#66BB6A"/>
        <ellipse cx="58" cy="22" rx="7" ry="4" fill="#4CAF50" transform="rotate(10 58 22)"/>
        <ellipse cx="68" cy="25" rx="8" ry="5" fill="#4CAF50" transform="rotate(20 68 25)"/>
        
        <!-- Seeds -->
        <ellipse cx="40" cy="45" rx="2" ry="3" fill="#FFF59D" transform="rotate(-20 40 45)"/>
        <ellipse cx="50" cy="48" rx="2" ry="3" fill="#FFF59D" transform="rotate(10 50 48)"/>
        <ellipse cx="60" cy="45" rx="2" ry="3" fill="#FFF59D" transform="rotate(20 60 45)"/>
        <ellipse cx="35" cy="55" rx="2" ry="3" fill="#FFF59D" transform="rotate(-10 35 55)"/>
        <ellipse cx="45" cy="58" rx="2" ry="3" fill="#FFF59D" transform="rotate(15 45 58)"/>
        <ellipse cx="55" cy="58" rx="2" ry="3" fill="#FFF59D" transform="rotate(-15 55 58)"/>
        <ellipse cx="65" cy="55" rx="2" ry="3" fill="#FFF59D" transform="rotate(10 65 55)"/>
        <ellipse cx="40" cy="68" rx="2" ry="3" fill="#FFF59D" transform="rotate(20 40 68)"/>
        <ellipse cx="50" cy="70" rx="2" ry="3" fill="#FFF59D" transform="rotate(-20 50 70)"/>
        <ellipse cx="60" cy="68" rx="2" ry="3" fill="#FFF59D" transform="rotate(-25 60 68)"/>
        <ellipse cx="47" cy="80" rx="2" ry="3" fill="#FFF59D" transform="rotate(5 47 80)"/>
        <ellipse cx="53" cy="80" rx="2" ry="3" fill="#FFF59D" transform="rotate(-5 53 80)"/>
      </svg>
    `;

    // Convert SVG to data URL
    const svgBlob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(svgBlob);
    link.href = url;

    // Cleanup
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [title]);

  return null;
}
