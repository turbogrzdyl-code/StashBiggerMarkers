// VideoJS Marker Text Enlarger Plugin - Standalone Version
(function() {
  // Register the plugin with VideoJS
  videojs.registerPlugin('bigMarkerText', function(options) {
    const player = this;
    
    // Default settings
    const settings = Object.assign({
      fontSize: '18px',
      fontWeight: 'bold',
      color: '#ffffff',
      textShadow: '0 2px 4px rgba(0,0,0,0.7)',
      verticalOffset: '-30px',
      horizontalOffset: '0',
      backgroundColor: 'rgba(0,0,0,0.6)',
      padding: '2px 8px',
      borderRadius: '4px'
    }, options);

    // Function to apply text styling to markers
    function styleMarkerText() {
      // Find all marker text elements
      const markerTexts = player.$('.vjs-marker-text');
      
      // Apply styles to each marker text
      markerTexts.forEach(textEl => {
        Object.assign(textEl.style, {
          'font-size': settings.fontSize,
          'font-weight': settings.fontWeight,
          'color': settings.color,
          'text-shadow': settings.textShadow,
          'transform': `translateX(${settings.horizontalOffset}) translateY(${settings.verticalOffset})`,
          'background-color': settings.backgroundColor,
          'padding': settings.padding,
          'border-radius': settings.borderRadius,
          'white-space': 'nowrap',
          'z-index': '10'
        });
      });
    }

    // Initialize the plugin
    player.ready(() => {
      // Apply styling immediately if markers exist
      styleMarkerText();
      
      // Set up periodic check for new markers
      const markerCheck = setInterval(() => {
        if (player.$('.vjs-marker-text')) {
          styleMarkerText();
        }
      }, 1000);
      
      // Clean up on player disposal
      player.on('dispose', () => clearInterval(markerCheck));
    });
  });
})();
