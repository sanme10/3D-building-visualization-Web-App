
// ═══════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════
const BLDGS = [{"h":10.041,"fp":[[46.77,-1.51,833.2],[43.47,-5.24,835.34],[59.47,-19.54,835.34],[62.77,-15.81,833.2],[47.38,-2.06,833.2]]},{"h":10.041,"fp":[[43.47,-5.24,835.34],[39.68,-9.53,833.24],[55.68,-23.82,833.24],[59.47,-19.54,835.34],[44.09,-5.79,835.34]]},{"h":6.83,"fp":[[34.73,9.4,831.81],[29.09,1.84,831.94],[38.69,-5.41,831.94],[44.34,2.15,831.81],[35.15,9.09,831.81]]},{"h":13.836,"fp":[[88.51,-5.63,839.43],[78.55,2.12,839.3],[67.95,-11.63,839.3],[77.91,-19.38,839.43],[88.07,-6.2,839.43]]},{"h":8.606,"fp":[[79.59,24.55,835.02],[74.93,18.62,835.02],[82.26,12.8,835.02],[86.92,18.72,835.02],[80.16,24.1,835.02]]},{"h":9.252,"fp":[[51.34,4.26,834.89],[60.69,-4.27,835.02],[76.9,13.67,835.02],[67.55,22.2,834.89],[51.97,4.95,834.89]]},{"h":6.484,"fp":[[37.06,15.65,832.09],[41.38,11.51,831.97],[56.52,27.47,831.97],[52.2,31.61,832.09],[37.62,16.24,832.09]]},{"h":3.565,"fp":[[42.93,11.23,829.1],[46.61,6.5,829.06],[56.03,13.92,829.06],[52.35,18.65,829.1],[43.29,11.52,829.1]]},{"h":9.589,"fp":[[89.52,29.2,836.1],[84.87,22.64,836.03],[98.69,12.75,836.03],[103.33,19.31,836.1],[90.01,28.84,836.1]]},{"h":10.51,"fp":[[58.64,37.12,836.29],[53.36,31.37,836.24],[63.23,22.2,836.24],[68.52,27.95,836.29],[59.11,36.69,836.29]]},{"h":9.496,"fp":[[104.53,35.42,835.96],[97.15,24.41,836.02],[104.75,19.26,836.02],[112.13,30.27,835.96],[104.84,35.22,835.96]]},{"h":12.62,"fp":[[91.33,47.23,840.0],[83.69,36.81,839.97],[97.31,26.73,839.97],[104.94,37.14,840.0],[91.82,46.87,840.0]]},{"h":14.082,"fp":[[82.0,52.63,840.79],[75.5,43.85,840.73],[82.91,38.29,840.73],[89.42,47.08,840.79],[82.3,52.41,840.79]]},{"h":6.908,"fp":[[68.03,48.35,833.26],[67.24,47.38,833.31],[78.13,38.37,833.31],[78.92,39.34,833.26],[68.45,48.01,833.26]]},{"h":9.906,"fp":[[67.24,47.38,833.31],[78.09,38.32,836.3],[67.66,47.04,833.31]]},{"h":10.061,"fp":[[67.2,47.34,836.3],[63.52,42.85,836.34],[74.42,33.83,836.34],[78.09,38.32,836.3],[67.62,46.99,836.3]]},{"h":10.061,"fp":[[63.54,42.87,833.22],[74.44,33.86,833.22],[63.96,42.52,833.22]]},{"h":7.107,"fp":[[63.54,42.87,833.22],[58.94,37.25,833.3],[69.84,28.24,833.3],[74.44,33.86,833.22],[63.96,42.52,833.22]]},{"h":9.026,"fp":[[32.37,22.64,834.81],[37.76,17.55,834.83],[53.58,34.47,834.83],[48.19,39.56,834.81],[32.98,23.3,834.81]]},{"h":9.165,"fp":[[25.77,26.29,834.84],[30.59,22.04,834.84],[47.31,41.18,834.84],[42.48,45.43,834.84],[26.41,27.03,834.84]]},{"h":9.165,"fp":[[25.77,26.29,834.84],[30.59,22.04,834.84],[47.95,41.91,834.84],[43.13,46.17,834.84],[26.41,27.03,834.84]]},{"h":14.201,"fp":[[45.42,70.33,840.47],[40.59,65.28,840.54],[52.9,53.35,840.54],[57.74,58.4,840.47],[45.91,69.85,840.47]]},{"h":3.122,"fp":[[51.28,75.7,829.37],[46.61,70.54,829.6],[59.4,58.84,829.6],[64.07,64.0,829.37],[51.89,75.14,829.37]]},{"h":3.196,"fp":[[57.93,82.86,830.18],[52.12,76.48,830.18],[69.64,60.33,830.18],[75.46,66.71,830.18],[58.54,82.3,830.18]]},{"h":3.196,"fp":[[57.93,82.86,830.18],[52.12,76.48,830.18],[69.64,60.33,830.18],[75.46,66.71,830.18],[58.54,82.3,830.18]]},{"h":15.319,"fp":[[63.82,90.14,842.49],[60.99,87.14,842.57],[73.06,75.6,842.57],[75.89,78.59,842.49],[64.24,89.74,842.49]]},{"h":12.456,"fp":[[67.32,81.26,839.92],[64.22,77.98,839.92],[70.04,72.41,839.92],[73.15,75.69,839.92],[67.74,80.86,839.92]]},{"h":7.466,"fp":[[92.97,61.72,834.65],[89.35,56.92,834.68],[103.02,46.49,834.68],[106.64,51.29,834.65],[93.48,61.33,834.65]]},{"h":10.342,"fp":[[95.61,70.06,837.76],[91.19,64.4,837.81],[99.28,58.01,837.81],[103.7,63.66,837.76],[95.93,69.8,837.76]]},{"h":6.535,"fp":[[-18.16,-33.93,830.27],[-26.96,-40.28,830.26],[-18.06,-52.76,830.26],[-9.26,-46.41,830.27],[-17.73,-34.53,830.27]]},{"h":6.535,"fp":[[-18.16,-33.93,830.27],[-26.96,-40.28,830.26],[-17.21,-53.95,830.26],[-8.41,-47.6,830.27],[-17.73,-34.53,830.27]]},{"h":9.651,"fp":[[-39.03,-57.16,832.58],[-47.03,-63.82,832.58],[-40.24,-72.05,832.58],[-32.24,-65.4,832.58],[-38.78,-57.46,832.58]]},{"h":9.651,"fp":[[-39.03,-57.16,832.58],[-47.03,-63.82,832.58],[-40.0,-72.35,832.58],[-32.0,-65.69,832.58],[-38.78,-57.46,832.58]]},{"h":6.803,"fp":[[-47.21,-79.33,829.32],[-43.33,-84.51,829.32],[-32.92,-76.63,829.32],[-36.81,-71.45,829.32],[-46.81,-79.03,829.32]]},{"h":6.803,"fp":[[-47.21,-79.33,829.32],[-43.33,-84.51,829.32],[-31.72,-75.72,829.32],[-35.61,-70.54,829.32],[-46.81,-79.03,829.32]]},{"h":10.419,"fp":[[-27.53,-8.94,834.34],[-34.2,-13.44,834.34],[-28.14,-22.53,834.34],[-21.46,-18.03,834.34],[-27.25,-9.36,834.34]]},{"h":6.839,"fp":[[36.76,45.68,832.26],[28.54,52.2,832.26],[12.65,31.96,832.26],[20.87,25.44,832.26],[36.07,44.8,832.26]]},{"h":8.979,"fp":[[120.41,48.72,835.88],[117.51,50.63,835.88],[110.89,40.5,835.88],[113.79,38.58,835.88],[120.09,48.24,835.88]]},{"h":3.677,"fp":[[100.9,56.65,831.08],[102.96,54.61,831.08],[109.87,61.66,831.08],[107.81,63.7,831.08],[101.14,56.89,831.08]]},{"h":10.196,"fp":[[107.38,50.88,837.43],[112.27,46.19,837.43],[119.88,54.2,837.43],[115.0,58.89,837.43],[107.65,51.16,837.43]]},{"h":5.956,"fp":[[82.16,77.31,832.9],[79.94,75.1,832.9],[85.42,69.55,832.9],[87.64,71.76,832.9],[82.34,77.12,832.9]]},{"h":9.464,"fp":[[-9.97,115.64,835.42],[-15.64,109.24,835.42],[-4.49,99.27,835.42],[1.17,105.67,835.42],[-9.53,115.24,835.42]]},{"h":9.511,"fp":[[-17.39,107.58,835.06],[-22.64,100.47,835.06],[-10.75,91.59,835.06],[-5.5,98.69,835.06],[-16.92,107.22,835.06]]},{"h":9.767,"fp":[[-23.64,101.48,834.94],[-28.3,96.12,834.94],[-16.34,85.62,834.94],[-11.68,90.98,834.94],[-23.2,101.09,834.94]]},{"h":9.205,"fp":[[-37.3,-109.06,831.84],[-31.76,-103.93,831.84],[-43.38,-91.25,831.84],[-48.91,-96.37,831.84],[-37.7,-108.62,831.84]]},{"h":12.597,"fp":[[-31.38,-83.58,835.85],[-37.3,-88.47,835.85],[-26.64,-101.52,835.85],[-20.72,-96.63,835.85],[-30.95,-84.1,835.85]]},{"h":9.451,"fp":[[1.2,-81.86,833.06],[4.81,-86.28,833.06],[19.97,-73.75,833.06],[16.36,-69.33,833.06],[1.72,-81.42,833.06]]},{"h":9.451,"fp":[[1.2,-81.86,833.06],[4.81,-86.28,833.06],[17.88,-75.47,833.06],[14.27,-71.06,833.06],[1.72,-81.42,833.06]]},{"h":9.636,"fp":[[15.8,-64.64,834.01],[20.62,-72.44,834.01],[35.75,-63.01,834.01],[30.93,-55.21,834.01],[16.41,-64.27,834.01]]},{"h":6.382,"fp":[[-19.71,-74.48,829.9],[-12.05,-67.95,829.9],[-19.97,-58.57,829.9],[-27.62,-65.1,829.9],[-20.12,-73.99,829.9]]},{"h":12.926,"fp":[[-18.8,-108.67,835.33],[-23.13,-114.12,835.33],[-13.25,-122.05,835.33],[-8.93,-116.6,835.33],[-18.22,-109.14,835.33]]},{"h":9.466,"fp":[[-24.15,-82.99,832.69],[-18.52,-94.33,832.69],[-1.26,-85.68,832.69],[-6.89,-74.34,832.69],[-23.55,-82.69,832.69]]},{"h":9.466,"fp":[[-24.15,-82.99,832.69],[-18.52,-94.33,832.69],[-3.05,-86.57,832.69],[-8.67,-75.24,832.69],[-23.55,-82.69,832.69]]},{"h":9.504,"fp":[[33.5,-88.64,833.12],[27.39,-82.15,833.12],[17.1,-91.95,833.12],[23.21,-98.44,833.12],[33.01,-89.1,833.12]]},{"h":6.837,"fp":[[5.54,-96.79,829.95],[-0.84,-88.52,829.95],[-9.83,-95.52,829.95],[-3.45,-103.79,829.95],[5.19,-97.06,829.95]]},{"h":5.564,"fp":[[44.07,-62.85,829.32],[40.46,-65.34,829.32],[46.6,-74.33,829.32],[50.21,-71.83,829.32],[44.4,-63.32,829.32]]},{"h":8.914,"fp":[[21.92,-50.64,833.72],[24.76,-56.54,833.72],[39.45,-49.4,833.72],[36.62,-43.51,833.72],[22.59,-50.32,833.72]]},{"h":10.123,"fp":[[-16.27,-24.86,834.02],[-7.24,-32.97,834.02],[2.25,-22.3,834.02],[-6.78,-14.19,834.02],[-15.94,-24.49,834.02]]},{"h":9.123,"fp":[[17.57,-14.83,834.17],[11.21,-21.87,834.12],[22.5,-32.18,834.12],[28.86,-25.13,834.17],[17.96,-15.18,834.17]]},{"h":8.496,"fp":[[3.34,-22.35,833.15],[6.11,-24.98,833.15],[16.28,-14.11,833.15],[13.51,-11.49,833.15],[3.73,-21.94,833.15]]},{"h":8.496,"fp":[[3.34,-22.35,833.15],[6.11,-24.98,833.15],[17.46,-12.86,833.15],[14.69,-10.24,833.15],[3.73,-21.94,833.15]]},{"h":9.166,"fp":[[18.31,-40.94,833.82],[22.88,-47.16,833.82],[31.34,-40.89,833.82],[26.77,-34.66,833.82],[18.76,-40.6,833.82]]},{"h":9.166,"fp":[[18.31,-40.94,833.82],[22.88,-47.16,833.82],[35.79,-37.59,833.82],[31.21,-31.36,833.82],[18.76,-40.6,833.82]]},{"h":8.594,"fp":[[20.57,-34.52,833.64],[22.85,-36.98,833.64],[32.27,-28.13,833.64],[29.98,-25.67,833.64],[20.96,-34.15,833.64]]},{"h":9.67,"fp":[[-12.29,-66.0,833.46],[-8.09,-72.64,833.46],[3.46,-65.24,833.46],[-0.74,-58.61,833.46],[-11.89,-65.75,833.46]]},{"h":9.346,"fp":[[-49.58,-44.57,832.4],[-57.59,-51.04,832.4],[-49.98,-60.56,832.4],[-41.97,-54.09,832.4],[-49.29,-44.92,832.4]]},{"h":9.346,"fp":[[-50.14,-43.87,832.4],[-58.15,-50.34,832.4],[-49.98,-60.56,832.4],[-41.97,-54.09,832.4],[-49.86,-44.22,832.4]]},{"h":6.233,"fp":[[-58.6,-56.89,828.52],[-63.55,-61.27,828.52],[-50.84,-75.81,828.52],[-45.88,-71.43,828.52],[-58.16,-57.4,828.52]]},{"h":6.712,"fp":[[51.88,-46.27,831.64],[49.25,-48.82,831.64],[55.35,-55.2,831.64],[57.98,-52.65,831.64],[52.09,-46.49,831.64]]},{"h":9.214,"fp":[[5.64,-59.33,833.5],[10.2,-65.75,833.32],[21.72,-57.51,833.32],[17.16,-51.08,833.5],[6.04,-59.04,833.5]]},{"h":10.547,"fp":[[-76.75,-62.35,832.38],[-84.74,-69.57,832.38],[-76.47,-78.81,832.38],[-68.48,-71.59,832.38],[-76.46,-62.67,832.38]]},{"h":6.876,"fp":[[-65.56,-75.13,828.91],[-68.74,-78.11,828.91],[-61.12,-86.31,828.91],[-57.94,-83.33,828.91],[-65.3,-75.41,828.91]]},{"h":12.194,"fp":[[-56.73,-84.92,834.27],[-60.88,-89.13,834.27],[-51.73,-98.24,834.27],[-47.58,-94.02,834.27],[-56.41,-85.23,834.27]]},{"h":2.429,"fp":[[-23.11,-51.31,825.45],[-34.07,-60.21,825.45],[-30.54,-64.61,825.45],[-19.57,-55.72,825.45],[-22.86,-51.63,825.45]]},{"h":2.648,"fp":[[-30.05,-49.68,825.49],[-33.42,-52.4,825.49],[-26.35,-61.21,825.49],[-22.98,-58.48,825.49],[-29.8,-49.99,825.49]]},{"h":2.429,"fp":[[-23.11,-51.31,825.45],[-34.07,-60.21,825.45],[-30.54,-64.61,825.45],[-19.57,-55.72,825.45],[-22.86,-51.63,825.45]]},{"h":6.64,"fp":[[1.89,0.64,831.13],[-4.97,-6.52,831.13],[6.02,-17.16,831.13],[12.88,-9.99,831.13],[2.27,0.28,831.13]]},{"h":6.673,"fp":[[-41.3,-5.68,830.33],[-35.8,-12.97,830.33],[-25.22,-4.9,830.33],[-30.72,2.39,830.33],[-40.94,-5.4,830.33]]},{"h":6.838,"fp":[[-51.0,0.78,830.23],[-46.04,-5.3,830.23],[-34.3,4.37,830.23],[-39.26,10.45,830.23],[-50.59,1.11,830.23]]},{"h":6.116,"fp":[[-61.16,-16.96,829.31],[-66.49,-23.0,829.31],[-52.7,-35.27,829.31],[-47.38,-29.22,829.31],[-60.69,-17.38,829.31]]},{"h":6.724,"fp":[[-70.88,-21.2,829.44],[-76.91,-27.73,829.44],[-66.17,-37.75,829.44],[-60.14,-31.22,829.44],[-70.51,-21.55,829.44]]},{"h":6.639,"fp":[[-42.37,-18.82,830.2],[-36.61,-26.75,830.2],[-30.07,-21.95,830.2],[-35.83,-14.02,830.2],[-42.15,-18.66,830.2]]},{"h":2.717,"fp":[[-49.36,-16.68,826.07],[-46.01,-21.03,826.07],[-35.98,-13.23,826.07],[-39.33,-8.88,826.07],[-49.02,-16.41,826.07]]},{"h":3.538,"fp":[[-44.38,-8.78,826.93],[-42.2,-11.61,826.93],[-39.09,-9.19,826.93],[-41.27,-6.36,826.93],[-44.03,-8.51,826.93]]},{"h":6.58,"fp":[[-82.92,-15.82,829.18],[-90.89,-25.02,829.18],[-83.72,-31.3,829.18],[-75.75,-22.09,829.18],[-82.67,-16.03,829.18]]},{"h":8.846,"fp":[[-97.41,-8.38,831.48],[-103.21,-17.03,831.48],[-91.36,-25.05,831.48],[-85.57,-16.39,831.48],[-97.0,-8.65,831.48]]},{"h":6.25,"fp":[[-98.57,-34.49,828.61],[-104.07,-39.41,828.61],[-96.73,-47.72,828.61],[-91.22,-42.8,828.61],[-98.31,-34.78,828.61]]},{"h":10.026,"fp":[[-91.04,-30.74,832.2],[-96.0,-35.39,832.2],[-83.75,-48.61,832.2],[-78.78,-43.96,832.2],[-90.62,-31.19,832.2]]},{"h":6.335,"fp":[[-86.76,-47.54,828.64],[-89.69,-50.13,828.64],[-85.76,-54.63,828.64],[-82.83,-52.04,828.64],[-86.63,-47.7,828.64]]},{"h":6.328,"fp":[[-97.82,-21.19,828.69],[-104.08,-26.59,828.69],[-97.52,-34.25,828.69],[-91.27,-28.84,828.69],[-97.6,-21.45,828.69]]},{"h":9.712,"fp":[[-108.02,-13.79,831.51],[-115.7,-20.21,831.51],[-109.21,-28.05,831.51],[-101.54,-21.63,831.51],[-107.8,-14.06,831.51]]},{"h":2.843,"fp":[[-94.73,-1.61,825.41],[-97.88,-6.49,825.41],[-88.18,-12.81,825.41],[-85.03,-7.93,825.41],[-94.4,-1.83,825.41]]},{"h":9.786,"fp":[[-108.72,13.26,832.2],[-114.23,6.32,832.2],[-102.55,-3.04,832.2],[-97.05,3.89,832.2],[-108.32,12.93,832.2]]},{"h":12.239,"fp":[[-90.3,14.79,834.98],[-96.88,6.25,834.98],[-94.55,4.44,834.98],[-87.98,12.98,834.98],[-90.05,14.59,834.98]]},{"h":6.736,"fp":[[-88.05,12.88,829.46],[-89.99,10.37,829.46],[-84.82,6.35,829.46],[-82.88,8.86,829.46],[-87.79,12.68,829.46]]},{"h":12.239,"fp":[[-90.3,14.79,834.98],[-96.88,6.25,834.98],[-94.55,4.44,834.98],[-87.98,12.98,834.98],[-90.05,14.59,834.98]]},{"h":6.736,"fp":[[-88.05,12.88,829.46],[-89.99,10.37,829.46],[-84.82,6.35,829.46],[-82.88,8.86,829.46],[-87.79,12.68,829.46]]},{"h":8.487,"fp":[[-52.05,27.87,832.48],[-55.82,31.47,832.48],[-63.47,23.37,832.48],[-59.69,19.77,832.48],[-52.45,27.44,832.48]]},{"h":5.576,"fp":[[-47.16,23.5,829.82],[-51.16,27.4,829.82],[-62.73,15.4,829.82],[-58.73,11.5,829.82],[-47.56,23.09,829.82]]},{"h":9.065,"fp":[[-42.24,19.76,832.93],[-49.74,13.23,832.93],[-44.15,6.74,832.93],[-36.65,13.27,832.93],[-42.05,19.53,832.93]]},{"h":9.05,"fp":[[-38.48,10.16,833.11],[-33.39,4.23,833.11],[-28.83,8.18,833.11],[-33.92,14.11,833.11],[-38.32,10.29,833.11]]},{"h":8.388,"fp":[[-83.53,32.55,831.86],[-80.28,30.34,831.86],[-73.47,40.47,831.86],[-76.73,42.67,831.86],[-83.3,32.9,831.86]]},{"h":2.942,"fp":[[-77.48,48.29,826.45],[-79.08,45.98,826.45],[-72.36,41.3,826.45],[-70.77,43.61,826.45],[-77.25,48.13,826.45]]},{"h":9.256,"fp":[[-95.6,20.89,832.16],[-99.43,16.18,832.16],[-94.06,11.75,832.16],[-90.22,16.46,832.16],[-95.41,20.73,832.16]]},{"h":9.23,"fp":[[-99.57,23.84,832.0],[-103.25,19.08,832.0],[-99.68,16.28,832.0],[-96.0,21.04,832.0],[-99.45,23.74,832.0]]},{"h":11.95,"fp":[[-92.88,20.72,834.85],[-89.2,17.91,834.85],[-83.23,25.8,834.85],[-86.91,28.61,834.85],[-92.68,20.99,834.85]]},{"h":6.036,"fp":[[-114.31,4.9,828.08],[-120.32,-2.17,828.08],[-109.05,-11.84,828.08],[-103.04,-4.77,828.08],[-113.92,4.57,828.08]]},{"h":8.032,"fp":[[10.36,122.06,834.21],[5.38,113.93,834.21],[19.99,104.9,834.21],[24.96,113.03,834.21],[10.86,121.75,834.21]]},{"h":2.963,"fp":[[20.64,94.86,828.81],[18.2,91.76,828.81],[37.06,76.8,828.81],[39.5,79.9,828.81],[21.29,94.34,828.81]]},{"h":2.464,"fp":[[33.24,79.99,828.19],[29.62,75.38,828.19],[33.52,72.29,828.19],[37.14,76.9,828.19],[33.89,79.48,828.19]]},{"h":2.963,"fp":[[20.64,94.86,828.81],[18.2,91.76,828.81],[37.06,76.8,828.81],[39.5,79.9,828.81],[21.29,94.34,828.81]]},{"h":2.464,"fp":[[33.24,79.99,828.19],[29.62,75.38,828.19],[33.52,72.29,828.19],[37.14,76.9,828.19],[33.89,79.48,828.19]]},{"h":5.835,"fp":[[5.81,58.06,831.28],[-0.35,49.86,831.28],[11.78,40.66,831.28],[17.94,48.87,831.28],[6.23,57.75,831.28]]},{"h":9.04,"fp":[[-52.25,78.07,833.6],[-58.7,69.91,833.6],[-50.05,62.99,833.6],[-43.59,71.15,833.6],[-51.95,77.83,833.6]]},{"h":9.11,"fp":[[-49.34,60.94,833.64],[-44.16,56.82,833.64],[-31.92,72.37,833.64],[-37.1,76.49,833.64],[-48.92,61.48,833.64]]},{"h":8.61,"fp":[[-35.41,77.88,833.48],[-30.0,73.17,833.48],[-21.54,82.99,833.48],[-26.95,87.7,833.48],[-35.12,78.22,833.48]]},{"h":4.634,"fp":[[-0.92,64.54,829.71],[-11.77,73.51,829.71],[-19.48,64.08,829.71],[-8.63,55.11,829.71],[-1.18,64.21,829.71]]},{"h":5.652,"fp":[[-25.23,56.41,830.35],[-18.66,50.86,830.35],[-12.89,57.77,830.35],[-19.47,63.31,830.35],[-25.03,56.65,830.35]]},{"h":9.438,"fp":[[3.58,103.87,835.3],[-0.95,97.47,835.3],[6.59,92.06,835.3],[11.13,98.47,835.3],[3.84,103.68,835.3]]},{"h":9.438,"fp":[[3.58,103.87,835.3],[-0.95,97.47,835.3],[6.59,92.06,835.3],[11.13,98.47,835.3],[3.84,103.68,835.3]]},{"h":6.663,"fp":[[-12.12,31.31,831.68],[-1.8,23.52,831.68],[3.17,30.18,831.68],[-7.15,37.97,831.68],[-11.95,31.54,831.68]]},{"h":10.202,"fp":[[-1.08,48.49,835.21],[-2.85,46.19,835.21],[4.87,40.18,835.21],[6.64,42.47,835.21],[-0.81,48.28,835.21]]},{"h":6.463,"fp":[[0.88,32.55,831.62],[4.3,29.8,831.62],[11.25,38.52,831.62],[7.83,41.27,831.62],[1.12,32.85,831.62]]},{"h":8.728,"fp":[[12.05,55.35,834.36],[17.2,51.5,834.36],[23.75,60.34,834.36],[18.6,64.2,834.36],[12.28,55.66,834.36]]},{"h":3.593,"fp":[[-6.7,86.56,828.58],[-9.8,82.14,828.58],[-2.69,77.09,828.58],[0.41,81.5,828.58],[-6.45,86.38,828.58]]},{"h":6.199,"fp":[[-42.7,56.3,830.72],[-39.45,53.57,830.72],[-33.76,60.41,830.72],[-37.0,63.14,830.72],[-42.5,56.54,830.72]]},{"h":8.697,"fp":[[-33.44,68.22,833.33],[-30.61,65.91,833.33],[-25.17,72.64,833.33],[-28.0,74.95,833.33],[-33.25,68.45,833.33]]},{"h":3.089,"fp":[[-17.88,39.59,827.75],[-12.04,34.98,827.75],[-3.41,46.01,827.75],[-9.25,50.62,827.75],[-17.58,39.97,827.75]]},{"h":2.739,"fp":[[-17.37,77.98,827.82],[-19.79,74.87,827.82],[-14.83,70.96,827.82],[-12.41,74.06,827.82],[-17.2,77.84,827.82]]},{"h":7.239,"fp":[[-20.51,65.55,831.93],[-25.64,69.48,831.93],[-30.75,62.74,831.93],[-25.62,58.81,831.93],[-20.69,65.32,831.93]]},{"h":5.467,"fp":[[-22.61,53.07,830.05],[-26.02,56.21,830.05],[-32.9,48.66,830.05],[-29.49,45.52,830.05],[-22.85,52.81,830.05]]}];
let KML_BLDGS = []; // imported buildings

const CENTER_LON = 83.976885, CENTER_LAT = 28.204464, MIN_ALT = 825.41;
const ZOOM = 17, TX0 = 96111, TY0 = 54825;
const R = 6371000;

// Tile → Three.js world coords (x=east, z=south)
function tile2xz(tx, ty) {
  const n = Math.pow(2, ZOOM);
  const lon = tx / n * 360 - 180;
  const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * ty / n))) * 180 / Math.PI;
  const cLat = CENTER_LAT * Math.PI / 180;
  const x = (lon - CENTER_LON) * Math.PI / 180 * R * Math.cos(cLat);
  const y = (lat - CENTER_LAT) * Math.PI / 180 * R;
  return { x, z: -y }; // z = -north
}

// Tile grid world bounds (3×3 centred on TX0,TY0)
const GRID_NW = tile2xz(TX0 - 1, TY0 - 1); // NW corner
const GRID_SE = tile2xz(TX0 + 2, TY0 + 2); // SE corner
const GRID_W  = GRID_SE.x - GRID_NW.x;
const GRID_H  = GRID_SE.z - GRID_NW.z;
const GRID_CX = (GRID_NW.x + GRID_SE.x) / 2;
const GRID_CZ = (GRID_NW.z + GRID_SE.z) / 2;

// ═══════════════════════════════════════════════
// THREE.JS
// ═══════════════════════════════════════════════
const W = () => innerWidth, H = () => innerHeight;
const canvas3 = document.getElementById('three-canvas');
canvas3.width = W(); canvas3.height = H();

const renderer = new THREE.WebGLRenderer({ canvas: canvas3, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(W(), H());
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setClearColor(0x090c12, 1);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x090c12, 0.0008);
const camera = new THREE.PerspectiveCamera(48, W() / H(), 0.1, 5000);

// Lights
scene.add(new THREE.AmbientLight(0x2a3a55, 1.1));
const sun = new THREE.DirectionalLight(0xffdcc8, 1.8);
sun.position.set(100, 320, 160);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1; sun.shadow.camera.far = 800;
sun.shadow.camera.left = sun.shadow.camera.bottom = -320;
sun.shadow.camera.right = sun.shadow.camera.top = 320;
sun.shadow.bias = -0.001;
scene.add(sun);
const fill = new THREE.DirectionalLight(0x6688cc, 0.4);
fill.position.set(-120, 200, -100);
scene.add(fill);

// ── GROUND PLANE ──
const groundMat = new THREE.MeshLambertMaterial({ color: 0x0d1421 });
const groundGeo = new THREE.PlaneGeometry(GRID_W, GRID_H);
groundGeo.rotateX(-Math.PI / 2);
const groundMesh = new THREE.Mesh(groundGeo, groundMat);
groundMesh.position.set(GRID_CX, -0.4, GRID_CZ);
groundMesh.receiveShadow = true;
scene.add(groundMesh);

const grid = new THREE.GridHelper(Math.max(GRID_W, GRID_H), 50, 0x131d2e, 0x131d2e);
grid.position.set(GRID_CX, -0.35, GRID_CZ);
scene.add(grid);

// ── BASEMAP ──
// ── BASEMAP — OSM ONLY ──
// ...existing code...
const OSM_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
// Toggle buildings visibility
let buildingsVisible = true;
function toggleBuildings() {
  buildingsVisible = !buildingsVisible;
  bldGrp.visible = buildingsVisible;
  document.getElementById('t-bld').classList.toggle('on', buildingsVisible);
}
// ...existing code...
let bmMesh = null;
let osmOn = false;
let gsatOn = false;

function toggleOSM() {
  osmOn ? unloadOSM() : loadOSM();
  if (gsatOn) unloadGoogleSat();
}

function unloadOSM() {
  osmOn = false;
  document.getElementById('t-bm').classList.remove('on');
  if (bmMesh) { scene.remove(bmMesh); bmMesh.geometry.dispose(); bmMesh.material.map.dispose(); bmMesh.material.dispose(); bmMesh = null; }
  grid.visible = true;
  groundMesh.visible = true; // <-- Show ground plane again
  groundMesh.material.color.setHex(0x0d1421);
  document.getElementById('bmstatus').style.display = 'none';
}

function toggleGoogleSat() {
  gsatOn ? unloadGoogleSat() : loadGoogleSat();
  if (osmOn) unloadOSM();
}

function unloadGoogleSat() {
  gsatOn = false;
  document.getElementById('t-gsat').classList.remove('on');
  if (bmMesh) { scene.remove(bmMesh); bmMesh.geometry.dispose(); bmMesh.material.map.dispose(); bmMesh.material.dispose(); bmMesh = null; }
  grid.visible = true;
  groundMesh.visible = true;
  groundMesh.material.color.setHex(0x0d1421);
  document.getElementById('bmstatus').style.display = 'none';
}

async function loadGoogleSat() {
  const status = document.getElementById('bmstatus');
  status.style.display = 'block';
  status.style.color = 'var(--orange)';
  status.textContent = '⟳ Loading Google Sat tiles…';

  const TILE_PX = 256, COLS = 3, ROWS = 3;
  const offscreen = document.createElement('canvas');
  offscreen.width = COLS * TILE_PX;
  offscreen.height = ROWS * TILE_PX;
  const ctx = offscreen.getContext('2d');
  ctx.fillStyle = '#0d1421';
  ctx.fillRect(0, 0, offscreen.width, offscreen.height);

  let loaded = 0, failed = 0;
  const total = COLS * ROWS;
  const jobs = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const tx = TX0 + (col - 1);
      const ty = TY0 + (row - 1);
      const url = 'https://mt1.google.com/vt/lyrs=s&x=' + tx + '&y=' + ty + '&z=' + ZOOM;
      const canvasX = col * TILE_PX;
      const canvasY = row * TILE_PX;
      jobs.push(new Promise(resolve => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          ctx.drawImage(img, canvasX, canvasY, TILE_PX, TILE_PX);
          loaded++;
          status.textContent = `⟳ Loading Google Sat… ${loaded + failed}/${total}`;
          resolve();
        };
        img.onerror = () => {
          failed++;
          status.textContent = `⟳ Loading Google Sat… ${loaded + failed}/${total}`;
          resolve();
        };
        img.src = url;
      }));
    }
  }
  await Promise.all(jobs);
  if (loaded === 0) {
    status.style.color = 'var(--red)';
    status.textContent = '✗ Google tiles blocked by browser CORS — try downloading and opening locally';
    return;
  }
  const tex = new THREE.CanvasTexture(offscreen);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  const bmGeo = new THREE.PlaneGeometry(GRID_W, GRID_H);
  bmGeo.rotateX(-Math.PI / 2);
  const bmMat = new THREE.MeshBasicMaterial({ map: tex, depthWrite: false });
  bmMesh = new THREE.Mesh(bmGeo, bmMat);
  bmMesh.position.set(GRID_CX, -0.38, GRID_CZ);
  bmMesh.renderOrder = -1;
  scene.add(bmMesh);
  gsatOn = true;
  grid.visible = false;
  groundMesh.visible = false;
  document.getElementById('t-gsat').classList.add('on');
  status.style.color = 'var(--green)';
  status.textContent = `✓ Google Sat loaded (${loaded}/${total} tiles)`;
  setTimeout(() => { status.style.display = 'none'; }, 3000);
}

async function loadOSM() {
  const status = document.getElementById('bmstatus');
  status.style.display = 'block';
  status.style.color = 'var(--orange)';
  status.textContent = '⟳ Loading OSM tiles…';

  // Stitch 3×3 tiles (each 256px) into one 768×768 canvas
  const TILE_PX = 256, COLS = 3, ROWS = 3;
  const offscreen = document.createElement('canvas');
  offscreen.width = COLS * TILE_PX;
  offscreen.height = ROWS * TILE_PX;
  const ctx = offscreen.getContext('2d');

  // Fill dark background in case some tiles fail
  ctx.fillStyle = '#0d1421';
  ctx.fillRect(0, 0, offscreen.width, offscreen.height);

  let loaded = 0, failed = 0;
  const total = COLS * ROWS;

  // dy=-1 is north (TY0-1), which maps to canvas row 0 (top)
  // dx=-1 is west  (TX0-1), which maps to canvas col 0 (left)
  const jobs = [];
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      const tx = TX0 + (col - 1);   // col 0 → TX0-1, col 1 → TX0, col 2 → TX0+1
      const ty = TY0 + (row - 1);   // row 0 → TY0-1 (north), row 2 → TY0+1 (south)
      const url = OSM_URL.replace('{z}', ZOOM).replace('{x}', tx).replace('{y}', ty);
      const canvasX = col * TILE_PX;
      const canvasY = row * TILE_PX;

      jobs.push(new Promise(resolve => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          ctx.drawImage(img, canvasX, canvasY, TILE_PX, TILE_PX);
          loaded++;
          status.textContent = `⟳ Loading OSM… ${loaded + failed}/${total}`;
          resolve();
        };
        img.onerror = () => {
          failed++;
          status.textContent = `⟳ Loading OSM… ${loaded + failed}/${total}`;
          resolve();
        };
        img.src = url;
      }));
    }
  }

  await Promise.all(jobs);

  if (loaded === 0) {
    status.style.color = 'var(--red)';
    status.textContent = '✗ OSM tiles blocked by browser CORS — try downloading and opening locally';
    return;
  }


  // Three.js PlaneGeometry(W,H).rotateX(-PI/2):
  //   UV(0,0) → SW corner, UV(1,1) → NE corner
  //   With flipY=true (default): texture bottom → UV v=0, texture top → UV v=1
  //   So canvas top-left (NW tile, row=0) must be at texture top → correct when flipY=true
  const tex = new THREE.CanvasTexture(offscreen);
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;

  const bmGeo = new THREE.PlaneGeometry(GRID_W, GRID_H);
  bmGeo.rotateX(-Math.PI / 2);
  const bmMat = new THREE.MeshBasicMaterial({ map: tex, depthWrite: false });
  bmMesh = new THREE.Mesh(bmGeo, bmMat);
  bmMesh.position.set(GRID_CX, -0.38, GRID_CZ);
  bmMesh.renderOrder = -1;
  scene.add(bmMesh);

  osmOn = true;
  grid.visible = false;
  groundMesh.visible = false; // <-- Hide ground plane when OSM is loaded
  document.getElementById('t-bm').classList.add('on');
  status.style.color = 'var(--green)';
  status.textContent = `✓ OSM loaded (${loaded}/${total} tiles)`;
  setTimeout(() => { status.style.display = 'none'; }, 3000);
}

// ── BUILDING GEOMETRY ──
function hCol(h) {
  const t = Math.min(1, Math.max(0, (h - 2) / 13));
  const stops = [[0, 0x1a4080], [0.25, 0x00d8ff], [0.5, 0x44ff80], [0.75, 0xff8c00], [1, 0xff3355]];
  for (let i = 0; i < stops.length - 1; i++) {
    if (t <= stops[i + 1][0]) {
      const f = (t - stops[i][0]) / (stops[i + 1][0] - stops[i][0]);
      return new THREE.Color(stops[i][1]).lerp(new THREE.Color(stops[i + 1][1]), f);
    }
  }
  return new THREE.Color(0xff3355);
}

// fp[i] = [local_x, local_y, roof_abs_alt]
// Three.js: x=local_x, y=alt-MIN_ALT, z=-local_y
// bottom y per vertex = (roof_alt - height) - MIN_ALT
function buildGeo(fp, h) {
  const n = fp.length;
  const pos = [], idx = [];
  fp.forEach(p => pos.push(p[0], p[2] - MIN_ALT, -p[1]));         // top ring
  fp.forEach(p => pos.push(p[0], p[2] - h - MIN_ALT, -p[1]));     // bottom ring
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    idx.push(i, j, n + j, i, n + j, n + i); // side wall (two triangles)
  }
  for (let i = 1; i < n - 1; i++) idx.push(0, i, i + 1);           // roof cap
  for (let i = 1; i < n - 1; i++) idx.push(n, n + i + 1, n + i);   // bottom cap
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

const meshes = [];
const bldGrp = new THREE.Group();
BLDGS.forEach((b, i) => {
  if (b.fp.length < 3) return;
  const col = hCol(b.h);
  const mat = new THREE.MeshPhongMaterial({ color: col, emissive: new THREE.Color(0), shininess: 35, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(buildGeo(b.fp, b.h), mat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.userData = { i, h: b.h, fp: b.fp, base: col.clone() };
  bldGrp.add(mesh); meshes.push(mesh);
});
scene.add(bldGrp);

// ═══════════════════════════════════════════════
// CAMERA ORBIT
// ═══════════════════════════════════════════════
let sph = { theta: 0.55, phi: 0.92, r: 310 };
let tgt = new THREE.Vector3(20, 5, 10);
let drag = false, panning = false, lm = { x: 0, y: 0 };
const nd = new THREE.Vector2();

function camUp() {
  const ph = Math.max(0.04, Math.min(1.55, sph.phi));
  camera.position.set(
    tgt.x + sph.r * Math.sin(ph) * Math.sin(sph.theta),
    tgt.y + sph.r * Math.cos(ph),
    tgt.z + sph.r * Math.sin(ph) * Math.cos(sph.theta)
  );
  camera.lookAt(tgt);
  drawCompass(); updateSB();
}

canvas3.addEventListener('mousedown', e => {
  drag = true; panning = e.button === 2 || (e.button === 0 && e.altKey);
  lm = { x: e.clientX, y: e.clientY };
});
canvas3.addEventListener('mousemove', e => {
  const rect = canvas3.getBoundingClientRect();
  nd.set(((e.clientX - rect.left) / rect.width) * 2 - 1, -((e.clientY - rect.top) / rect.height) * 2 + 1);
  if (drag) {
    const dx = e.clientX - lm.x, dy = e.clientY - lm.y;
    if (panning) {
      const s = sph.r * 0.001;
      const ri = new THREE.Vector3(), wd = new THREE.Vector3();
      camera.getWorldDirection(wd); ri.crossVectors(camera.up, wd).normalize();
      tgt.addScaledVector(ri, dx * s);
      tgt.addScaledVector(new THREE.Vector3(0, 1, 0), -dy * s);
    } else { sph.theta -= dx * 0.006; sph.phi += dy * 0.006; }
    camUp(); lm = { x: e.clientX, y: e.clientY };
  }
  onHover(e);
  updateMeasLine();
  updateLabels();
});
canvas3.addEventListener('mouseup', e => {
  const moved = Math.abs(e.clientX - lm.x) > 4 || Math.abs(e.clientY - lm.y) > 4;
  if (!moved) onClick(e);
  drag = false;
});
canvas3.addEventListener('wheel', e => {
  e.preventDefault();
  sph.r = Math.max(12, Math.min(1200, sph.r * (1 + e.deltaY * 0.001)));
  camUp();
}, { passive: false });
canvas3.addEventListener('contextmenu', e => e.preventDefault());
canvas3.addEventListener('dblclick', e => {
  if (tool === 'area' && mPts.length >= 3) {
    document.getElementById('mhint').textContent = `Area closed — ${mPts.length} vertices`;
    areaFinished = true;
    updateMeasResult();
  }
});

// ═══════════════════════════════════════════════
// TOOLS
// ═══════════════════════════════════════════════
let tool = 'sel', dmode = 'hc', selMesh = null, hovMesh = null;
const rc = new THREE.Raycaster();

function setTool(t) {
  tool = t;
  ['sel','pan','dist','area','ht'].forEach(k => {
    const b = document.getElementById('t-' + k); if (b) { b.classList.remove('on','mo'); }
  });
  const isMeas = ['dist','area','ht'].includes(t);
  const btn = document.getElementById('t-' + t);
  if (btn) btn.classList.add(isMeas ? 'mo' : 'on');
  document.getElementById('mp').style.display = isMeas ? 'block' : 'none';
  document.getElementById('ip').style.display = isMeas ? 'none' : 'block';
  document.getElementById('bmstatus').style.display = 'none';
  document.getElementById('t-bm').classList.toggle('on', osmOn);
  if (isMeas) {
    document.getElementById('mt').textContent = { dist: 'Distance', area: 'Area Measure', ht: 'Height Measure' }[t];
    clearMeas();
  }
  canvas3.style.cursor = t === 'pan' ? 'grab' : isMeas ? 'crosshair' : 'default';
}

function setMode(m) {
  dmode = m;
  ['hc','sol','wf'].forEach(k => document.getElementById('t-' + k).classList.remove('on'));
  document.getElementById('t-' + m).classList.add('on');
  meshes.forEach(me => {
    me.material.wireframe = m === 'wf';
    me.material.color.copy(m === 'wf' ? new THREE.Color(0x00d8ff) : m === 'sol' ? new THREE.Color(0x3a5a7a) : me.userData.base);
  });
}
let shadOn = true;
function toggleShad() {
  shadOn = !shadOn;
  renderer.shadowMap.enabled = shadOn; sun.castShadow = shadOn;
  document.getElementById('t-sh').classList.toggle('on', shadOn);
}

// ═══════════════════════════════════════════════
// HOVER & SELECT
// ═══════════════════════════════════════════════
function onHover(e) {
  if (tool !== 'sel') return;
  rc.setFromCamera(nd, camera);
  const hits = rc.intersectObjects(meshes);
  const tip = document.getElementById('tip');
  if (hits.length) {
    const m = hits[0].object;
    if (hovMesh && hovMesh !== m && hovMesh !== selMesh) hovMesh.material.emissive.set(0);
    hovMesh = m;
    if (m !== selMesh) m.material.emissive.setHex(0x001a2e);
    canvas3.style.cursor = 'pointer';
    tip.style.display = 'block';
    tip.style.left = (e.clientX + 14) + 'px'; tip.style.top = (e.clientY - 10) + 'px';
    const alts = m.userData.fp.map(p => p[2]);
    const roof = alts.reduce((a, b) => a + b, 0) / alts.length;
    tip.innerHTML = `<b style="color:var(--cyan)">#${m.userData.i + 1}</b><br>H: ${m.userData.h.toFixed(1)}m · Roof: ${roof.toFixed(1)}m`;
    const pt = hits[0].point;
    document.getElementById('coordbar').textContent = `X:${pt.x.toFixed(1)}m  Z:${pt.z.toFixed(1)}m  Alt:${(pt.y + MIN_ALT).toFixed(1)}m`;
  } else {
    if (hovMesh && hovMesh !== selMesh) hovMesh.material.emissive.set(0);
    hovMesh = null;
    canvas3.style.cursor = tool === 'pan' ? 'grab' : 'default';
    tip.style.display = 'none';
  }
}

function onClick(e) {
  if (['dist','area','ht'].includes(tool)) { addMeasPt(e); return; }
  if (tool !== 'sel') return;
  rc.setFromCamera(nd, camera);
  const hits = rc.intersectObjects(meshes);
  if (selMesh) selMesh.material.emissive.set(0);
  selMesh = null;
  if (hits.length) {
    const m = hits[0].object; selMesh = m; m.material.emissive.setHex(0x001520);
    const fp = m.userData.fp;
    let area = 0;
    for (let i = 0; i < fp.length; i++) { const j = (i + 1) % fp.length; area += fp[i][0] * fp[j][1] - fp[j][0] * fp[i][1]; }
    area = Math.abs(area) / 2;
    const alts = fp.map(p => p[2]), roof = alts.reduce((a,b)=>a+b,0)/alts.length, grd = roof - m.userData.h;
    const cat = m.userData.h < 5 ? 'Low-rise' : m.userData.h < 10 ? 'Mid-rise' : 'Tall';
    document.getElementById('nosel').style.display = 'none';
    document.getElementById('binfo').style.display = 'block';
    document.getElementById('bid').textContent = `#${m.userData.i + 1}`;
    document.getElementById('bh').textContent = m.userData.h.toFixed(2) + ' m';
    document.getElementById('bg').textContent = grd.toFixed(2) + ' m';
    document.getElementById('br').textContent = roof.toFixed(2) + ' m';
    document.getElementById('ba').textContent = area.toFixed(1) + ' m²';
    document.getElementById('bc').textContent = cat;
    document.getElementById('ssel').style.display = 'flex';
    document.getElementById('sname').textContent = `#${m.userData.i + 1} (${m.userData.h.toFixed(1)}m)`;
  } else {
    document.getElementById('nosel').style.display = 'block';
    document.getElementById('binfo').style.display = 'none';
    document.getElementById('bid').textContent = '—';
    document.getElementById('ssel').style.display = 'none';
  }
}

// ═══════════════════════════════════════════════
// MEASUREMENT — 3D LINES + HTML LABELS
// ═══════════════════════════════════════════════
const measGrp = new THREE.Group();
scene.add(measGrp);

let mPts = []; // THREE.Vector3 array
let areaFinished = false;
let tempLineMesh = null;
let mouseWorld = null; // current ground hit for rubber-band

// Shared material for measure lines — renderOrder high so they draw on top
const MLINE_MAT = new THREE.LineBasicMaterial({ color: 0xff8c00, depthTest: false, depthWrite: false });
const MRUBBER_MAT = new THREE.LineBasicMaterial({ color: 0xff8c00, depthTest: false, depthWrite: false, transparent: true, opacity: 0.55 });
const MFILL_MAT = new THREE.MeshBasicMaterial({ color: 0x00d8ff, transparent: true, opacity: 0.1, depthTest: false, side: THREE.DoubleSide });

function makeLineMesh(pts, mat, renderOrder = 10) {
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const l = new THREE.Line(geo, mat);
  l.renderOrder = renderOrder;
  return l;
}

function rebuildMeasScene() {
  // Clear existing measure geometry
  while (measGrp.children.length) { const c = measGrp.children[0]; c.geometry.dispose(); measGrp.remove(c); }
  if (mPts.length === 0) return;

  // Draw completed segments
  for (let i = 0; i < mPts.length - 1; i++) {
    measGrp.add(makeLineMesh([mPts[i], mPts[i + 1]], MLINE_MAT));
  }

  // For area: draw closing line + fill polygon
  if (tool === 'area' && mPts.length >= 3) {
    // Closing line (last pt → first pt, dashed look via slightly dim material)
    const closeMat = new THREE.LineBasicMaterial({ color: 0x00d8ff, depthTest: false, depthWrite: false, transparent: true, opacity: 0.5 });
    measGrp.add(makeLineMesh([mPts[mPts.length - 1], mPts[0]], closeMat));

    // Fill polygon (flat triangulation fan at y=avg)
    const avgY = mPts.reduce((s, p) => s + p.y, 0) / mPts.length;
    const fillPts = mPts.map(p => new THREE.Vector3(p.x, avgY + 0.1, p.z));
    const fillPos = [];
    for (let i = 1; i < fillPts.length - 1; i++) {
      fillPos.push(...fillPts[0].toArray(), ...fillPts[i].toArray(), ...fillPts[i + 1].toArray());
    }
    const fillGeo = new THREE.BufferGeometry();
    fillGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(fillPos), 3));
    const fillMesh = new THREE.Mesh(fillGeo, MFILL_MAT);
    fillMesh.renderOrder = 9;
    measGrp.add(fillMesh);
  }

  // Point spheres
  mPts.forEach((pt, i) => {
    const col = i === 0 ? 0x00d8ff : 0xff8c00;
    const sg = new THREE.SphereGeometry(1.2, 8, 6);
    const sm = new THREE.MeshBasicMaterial({ color: col, depthTest: false });
    const sp = new THREE.Mesh(sg, sm);
    sp.position.copy(pt);
    sp.renderOrder = 11;
    measGrp.add(sp);
  });
}

function hitGround(e) {
  rc.setFromCamera(nd, camera);
  // Try buildings first
  const bh = rc.intersectObjects(meshes);
  if (bh.length) return bh[0].point.clone();
  // Fall back to ground plane
  const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const pt = new THREE.Vector3();
  rc.ray.intersectPlane(pl, pt);
  return pt;
}

function updateMeasLine() {
  // Remove previous rubber-band line
  if (tempLineMesh) { measGrp.remove(tempLineMesh); tempLineMesh.geometry.dispose(); tempLineMesh = null; }
  if (!['dist','area'].includes(tool) || mPts.length === 0) return;
  mouseWorld = hitGround();
  if (!mouseWorld) return;
  const linePts = [mPts[mPts.length - 1], mouseWorld];
  tempLineMesh = makeLineMesh(linePts, MRUBBER_MAT, 10);
  measGrp.add(tempLineMesh);
}

function addMeasPt(e) {
  if (tool === 'ht') {
    rc.setFromCamera(nd, camera);
    const hits = rc.intersectObjects(meshes);
    if (hits.length) {
      const m = hits[0].object;
      const alts = m.userData.fp.map(p => p[2]);
      const roof = alts.reduce((a,b)=>a+b,0)/alts.length, grd = roof-m.userData.h;
      document.getElementById('mres').textContent = m.userData.h.toFixed(2);
      document.getElementById('munit').textContent = 'meters';
      document.getElementById('mhint').textContent = `#${m.userData.i+1} · Roof: ${roof.toFixed(1)}m · Ground: ${grd.toFixed(1)}m`;
    }
    return;
  }
  const pt = hitGround(e);
  if (!pt) return;
  mPts.push(pt.clone());
  rebuildMeasScene();
  updateMeasResult();
  updateLabels();
}

function updateMeasResult() {
  if (mPts.length < 2) { document.getElementById('mres').textContent='—'; return; }
  if (tool === 'dist') {
    let tot = 0;
    for (let i = 0; i < mPts.length - 1; i++) tot += mPts[i].distanceTo(mPts[i + 1]);
    document.getElementById('mres').textContent = tot >= 1000 ? (tot/1000).toFixed(3) : tot.toFixed(2);
    document.getElementById('munit').textContent = tot >= 1000 ? 'km' : 'm';
    document.getElementById('mhint').textContent = `${mPts.length} points · ${mPts.length-1} segment${mPts.length>2?'s':''}`;
  }
  if (tool === 'area') {
    let a = 0;
    for (let i = 0; i < mPts.length; i++) { const j=(i+1)%mPts.length; a+=mPts[i].x*mPts[j].z-mPts[j].x*mPts[i].z; }
    document.getElementById('mres').textContent = Math.abs(a/2).toFixed(1);
    document.getElementById('munit').textContent = 'm²';
    document.getElementById('mhint').textContent = areaFinished ? `${mPts.length} vertices` : `${mPts.length} vertices · dbl-click to close`;
  }
}

function clearMeas() {
  mPts=[]; areaFinished=false; mouseWorld=null;
  while(measGrp.children.length){const c=measGrp.children[0];c.geometry?.dispose();c.material?.dispose();measGrp.remove(c);}
  tempLineMesh=null;
  document.getElementById('mres').textContent='—';
  document.getElementById('munit').textContent='—';
  document.getElementById('mhint').textContent='Click on the scene to place first point';
  document.getElementById('labels').innerHTML='';
}

// ═══════════════════════════════════════════════
// HTML LABELS — project 3D points to screen
// ═══════════════════════════════════════════════
function world2screen(pt) {
  const v = pt.clone().project(camera);
  return { x: (v.x + 1) / 2 * W(), y: -(v.y - 1) / 2 * H() };
}

function updateLabels() {
  const container = document.getElementById('labels');
  container.innerHTML = '';
  if (!['dist','area'].includes(tool)) return;

  // Point labels (numbered)
  mPts.forEach((pt, i) => {
    const sc = world2screen(pt);
    const el = document.createElement('div');
    el.className = 'mlabel' + (i === 0 ? ' first' : '');
    el.style.left = sc.x + 'px';
    el.style.top = sc.y + 'px';
    el.textContent = `P${i + 1}`;
    container.appendChild(el);
  });

  // Segment distance labels at midpoints
  for (let i = 0; i < mPts.length - 1; i++) {
    const mid = new THREE.Vector3().addVectors(mPts[i], mPts[i+1]).multiplyScalar(0.5);
    const sc = world2screen(mid);
    const dist = mPts[i].distanceTo(mPts[i+1]);
    const el = document.createElement('div');
    el.className = 'mlabel';
    el.style.left = sc.x + 'px';
    el.style.top = (sc.y - 4) + 'px';
    el.style.borderColor = 'var(--orange)';
    el.style.color = 'var(--orange)';
    el.textContent = dist >= 1000 ? (dist/1000).toFixed(2) + 'km' : dist.toFixed(1) + 'm';
    container.appendChild(el);
  }

  // Area label at centroid
  if (tool === 'area' && mPts.length >= 3) {
    const cx2 = mPts.reduce((s,p)=>s+p.x,0)/mPts.length;
    const cy2 = mPts.reduce((s,p)=>s+p.y,0)/mPts.length;
    const cz2 = mPts.reduce((s,p)=>s+p.z,0)/mPts.length;
    const sc = world2screen(new THREE.Vector3(cx2, cy2, cz2));
    let a = 0;
    for(let i=0;i<mPts.length;i++){const j=(i+1)%mPts.length;a+=mPts[i].x*mPts[j].z-mPts[j].x*mPts[i].z;}
    const el = document.createElement('div');
    el.className = 'area-label';
    el.style.left = sc.x + 'px';
    el.style.top = sc.y + 'px';
    el.textContent = Math.abs(a/2).toFixed(1) + ' m²';
    container.appendChild(el);
  }
}

// ═══════════════════════════════════════════════
// CAMERA PRESETS
// ═══════════════════════════════════════════════
const PRESETS = [
  {theta:.55,phi:.92,r:310},{theta:0,phi:.02,r:400},
  {theta:0,phi:1.08,r:290},{theta:Math.PI/2,phi:1.08,r:290},
  {theta:Math.PI/4,phi:.60,r:350}
];
function setPreset(i, btn) {
  document.querySelectorAll('.vb').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  tgt.set(20,5,10); sph={...PRESETS[i]}; camUp();
}
function resetView() { setPreset(0, document.getElementById('vb0')); }

// ═══════════════════════════════════════════════
// COMPASS
// ═══════════════════════════════════════════════
function drawCompass() {
  const cv=document.getElementById('compass'), c=cv.getContext('2d'), cx=26,cy=26,r=20;
  c.clearRect(0,0,52,52);
  c.save(); c.translate(cx,cy); c.rotate(-sph.theta);
  c.beginPath(); c.arc(0,0,r,0,Math.PI*2);
  c.fillStyle='rgba(11,15,23,.9)'; c.fill();
  c.strokeStyle='#1c2535'; c.lineWidth=1.5; c.stroke();
  c.beginPath(); c.moveTo(0,-r+3); c.lineTo(-4,3); c.lineTo(4,3); c.closePath();
  c.fillStyle='#ff3355'; c.fill();
  c.beginPath(); c.moveTo(0,r-3); c.lineTo(-4,-3); c.lineTo(4,-3); c.closePath();
  c.fillStyle='#283550'; c.fill();
  c.restore();
  const a=-sph.theta, nx=cx+(r-4)*Math.sin(a)*-1, ny=cy+(r-4)*Math.cos(a)*-1;
  c.font='bold 8px Space Mono'; c.fillStyle='#ff3355';
  c.textAlign='center'; c.textBaseline='middle'; c.fillText('N',nx,ny);
}

// ═══════════════════════════════════════════════
// SCALE BAR
// ═══════════════════════════════════════════════
function updateSB() {
  const a=new THREE.Vector3(-25,0,0).project(camera);
  const b=new THREE.Vector3(25,0,0).project(camera);
  const px=Math.abs(b.x-a.x)*W()/2;
  const mpp=50/px;
  const tgts=[1,2,5,10,20,50,100,200,500];
  const best=tgts.reduce((p,c)=>Math.abs(c/mpp-55)<Math.abs(p/mpp-55)?c:p);
  document.getElementById('slbl').textContent=best>=1000?(best/1000)+'km':best+' m';
  document.getElementById('sline').style.width=(best/mpp)+'px';
}

// ═══════════════════════════════════════════════
// SCREENSHOT
// ═══════════════════════════════════════════════
function doShot() {
  renderer.render(scene,camera);
  const a=document.createElement('a');
  a.href=canvas3.toDataURL(); a.download='3d_buildings.png'; a.click();
}

// ═══════════════════════════════════════════════
// KML IMPORT
// ═══════════════════════════════════════════════
function setKmlStatus(message, color = 'var(--dim)') {
  const node = document.getElementById('kml-status');
  if (!node) return;
  node.style.color = color;
  node.textContent = message;
}

function parseKmlBuildings(kmlText) {
  const parser = new DOMParser();
  const xml = parser.parseFromString(kmlText, 'application/xml');
  const parseErr = xml.querySelector('parsererror');
  if (parseErr) throw new Error('Invalid KML/XML');

  // Helper to extract polygons recursively
  function extractPolygons(node) {
    let polys = [];
    // Direct Polygon children
    polys = polys.concat(Array.from(node.getElementsByTagName('Polygon')));
    // MultiGeometry: recurse
    Array.from(node.getElementsByTagName('MultiGeometry')).forEach(mg => {
      polys = polys.concat(extractPolygons(mg));
    });
    return polys;
  }

  // Find all Placemark elements
  const placemarks = Array.from(xml.getElementsByTagName('Placemark'));
  let polygons = [];
  placemarks.forEach(pm => {
    polygons = polygons.concat(extractPolygons(pm));
  });
  // Fallback: global polygons
  if (polygons.length === 0) {
    polygons = extractPolygons(xml);
  }

  const results = [];
  polygons.forEach(poly => {
    const coordNode = poly.getElementsByTagName('coordinates')[0];
    if (!coordNode) return;

    // Find parent Placemark for attributes
    let pm = poly.parentNode;
    while (pm && pm.tagName !== 'Placemark') pm = pm.parentNode;
    let height = null, description = '', name = '', extData = {};
    if (pm) {
      const descNode = pm.getElementsByTagName('description')[0];
      if (descNode) {
        description = descNode.textContent.trim();
        const hm = description.match(/Height\s*=\s*([0-9.]+)/);
        if (hm) height = parseFloat(hm[1]);
      }
      const nameNode = pm.getElementsByTagName('name')[0];
      if (nameNode) name = nameNode.textContent.trim();
      const extNode = pm.getElementsByTagName('ExtendedData')[0];
      if (extNode) {
        Array.from(extNode.getElementsByTagName('Data')).forEach(d => {
          const key = d.getAttribute('name');
          const valNode = d.getElementsByTagName('value')[0];
          if (key && valNode) extData[key] = valNode.textContent.trim();
        });
      }
    }

    const tuples = coordNode.textContent.trim().split(/\s+/).filter(Boolean);
    let raw = [];
    tuples.forEach(tuple => {
      const parts = tuple.split(',');
      if (parts.length < 2) return;
      const lon = Number(parts[0]);
      const lat = Number(parts[1]);
      const alt = Number.isFinite(Number(parts[2])) ? Number(parts[2]) : MIN_ALT + 8;
      if (!Number.isFinite(lon) || !Number.isFinite(lat)) return;
      const cLat = CENTER_LAT * Math.PI / 180;
      const localX = (lon - CENTER_LON) * Math.PI / 180 * R * Math.cos(cLat);
      const localY = (lat - CENTER_LAT) * Math.PI / 180 * R;
      raw.push([localX, localY, alt, lon, lat]);
    });
    if (raw.length > 3) {
      const first = raw[0], last = raw[raw.length - 1];
      if (Math.abs(first[0] - last[0]) < 0.01 && Math.abs(first[1] - last[1]) < 0.01) raw.pop();
    }
    if (raw.length < 3 || height == null) return;

    // Compute ground elevation as max(altitudes) - height
    const maxAlt = Math.max(...raw.map(p => p[2]));
    const groundAlt = maxAlt - height;

    // RDP simplification on 2D footprint
    function rdp(pts_2d, eps=0.45) {
      if (pts_2d.length <= 2) return [0, pts_2d.length-1];
      function perp_dist(p, a, b) {
        const dx = b[0]-a[0], dy = b[1]-a[1];
        if (dx === 0 && dy === 0) return Math.hypot(p[0]-a[0], p[1]-a[1]);
        const t = Math.max(0, Math.min(1, ((p[0]-a[0])*dx + (p[1]-a[1])*dy) / (dx*dx + dy*dy)));
        return Math.hypot(p[0]-a[0]-t*dx, p[1]-a[1]-t*dy);
      }
      function rec(s, e) {
        if (e - s <= 1) return [];
        let dm = 0, mi = s;
        for (let i = s+1; i < e; i++) {
          const d = perp_dist(pts_2d[i], pts_2d[s], pts_2d[e]);
          if (d > dm) { dm = d; mi = i; }
        }
        return (dm > eps) ? (rec(s, mi).concat([mi], rec(mi, e))) : [];
      }
      const keep = Array.from(new Set([0].concat(rec(0, pts_2d.length-1), [pts_2d.length-1]))).sort((a,b)=>a-b);
      return keep;
    }
    const pts2d = raw.map(p => [p[0], p[1]]);
    const keepIdx = rdp(pts2d, 0.45);
    if (keepIdx.length < 3) return;
    const fp = keepIdx.map(i => [raw[i][0], raw[i][1], raw[i][2]]);

    // Shift altitudes so ground is at MIN_ALT
    const fpShifted = fp.map(([x, y, alt]) => [x, y, alt - groundAlt + MIN_ALT]);
    results.push({ h: height, fp: fpShifted, name, description, extData });
  });

  return results;
}

function clearBuildingMeshes() {
  if (selMesh) selMesh.material.emissive.set(0);
  if (hovMesh && hovMesh !== selMesh) hovMesh.material.emissive.set(0);
  selMesh = null;
  hovMesh = null;

  meshes.forEach(mesh => {
    mesh.geometry.dispose();
    mesh.material.dispose();
  });
  meshes.length = 0;
  bldGrp.clear();

  document.getElementById('nosel').style.display = 'block';
  document.getElementById('binfo').style.display = 'none';
  document.getElementById('bid').textContent = '—';
  document.getElementById('ssel').style.display = 'none';
}

function applyDisplayModeToMesh(mesh) {
  mesh.material.wireframe = dmode === 'wf';
  mesh.material.color.copy(dmode === 'wf' ? new THREE.Color(0x00d8ff) : dmode === 'sol' ? new THREE.Color(0x3a5a7a) : mesh.userData.base);
}

function loadBuildingsFromArray(buildings) {
    setTimeout(() => { const ld = document.getElementById('ld'); if (ld) ld.style.display = 'none'; }, 500);
  clearBuildingMeshes();
  KML_BLDGS = buildings;
  KML_BLDGS.forEach((b, i) => {
    if (!b.fp || b.fp.length < 3) return;
    const col = hCol(b.h);
    const mat = new THREE.MeshPhongMaterial({ color: col, emissive: new THREE.Color(0), shininess: 35, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(buildGeo(b.fp, b.h), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData = { i, h: b.h, fp: b.fp, base: col.clone() };
    applyDisplayModeToMesh(mesh);
    bldGrp.add(mesh);
    meshes.push(mesh);
  });
  const statCount = document.querySelector('#stats b');
  if (statCount) statCount.textContent = String(meshes.length);
}

function initKmlImport() {
  const input = document.getElementById('kml-upload');
  const button = document.getElementById('kml-visualize');
  const loadingDiv = document.getElementById('kml-loading');
  const lfill = document.getElementById('kml-lfill');
  const loadStatus = document.getElementById('kml-load-status');
  const statusDiv = document.getElementById('kml-status');
  if (!input || !button || !loadingDiv || !lfill || !loadStatus || !statusDiv) return;

  function showLoading(msg) {
    loadingDiv.style.display = 'flex';
    statusDiv.style.display = 'none';
    loadStatus.textContent = msg;
    lfill.style.width = '0';
    lfill.style.animation = 'la 1.3s ease-in-out infinite';
  }
  function hideLoading() {
    loadingDiv.style.display = 'none';
    statusDiv.style.display = 'block';
    lfill.style.animation = 'none';
  }
  function setKmlStatus(message, color = 'var(--dim)') {
    statusDiv.style.display = 'block';
    statusDiv.style.color = color;
    statusDiv.textContent = message;
  }

  button.addEventListener('click', async () => {
    const file = input.files && input.files[0];
    if (!file) {
      setKmlStatus('Select a KML/KMZ file first.', 'var(--orange)');
      hideLoading();
      return;
    }

    showLoading('Reading file…');
    try {
      let kmlText = null;
      if (file.name.toLowerCase().endsWith('.kmz')) {
        showLoading('Extracting KMZ…');
        const zip = await JSZip.loadAsync(file);
        // Find first .kml file in KMZ
        let kmlFile = null;
        zip.forEach((relativePath, zipEntry) => {
          if (!kmlFile && zipEntry.name.toLowerCase().endsWith('.kml')) {
            kmlFile = zipEntry;
          }
        });
        if (!kmlFile) throw new Error('No KML found in KMZ');
        kmlText = await kmlFile.async('text');
      } else {
        kmlText = await file.text();
      }
      showLoading('Parsing KML polygons…');
      const buildings = parseKmlBuildings(kmlText);
      if (!buildings.length) {
        hideLoading();
        setKmlStatus('No building polygons found in file.', 'var(--red)');
        return;
      }
      showLoading('Extruding ' + buildings.length + ' buildings…');
      // Simulate extrusion progress
      lfill.style.animation = 'none';
      lfill.style.width = '0';
      let progress = 0;
      const total = buildings.length;
      function animateExtrude() {
        progress += Math.ceil(total / 20);
        lfill.style.width = Math.min(190, Math.round(190 * progress / total)) + 'px';
        if (progress < total) {
          setTimeout(animateExtrude, 40);
        } else {
          lfill.style.width = '190px';
          hideLoading();
          setKmlStatus(`Loaded ${buildings.length} buildings from ${file.name}`, 'var(--green)');
          loadBuildingsFromArray(buildings);
        }
      }
      animateExtrude();
    } catch (err) {
      hideLoading();
      setKmlStatus('Failed to parse KML/KMZ file.', 'var(--red)');
    }
  });
}

// ═══════════════════════════════════════════════
// RESIZE & RENDER LOOP
// ═══════════════════════════════════════════════
window.addEventListener('resize', () => {
  canvas3.width=W(); canvas3.height=H();
  camera.aspect=W()/H(); camera.updateProjectionMatrix();
  renderer.setSize(W(),H());
});

let fr = 0;
(function loop() {
  requestAnimationFrame(loop);
  renderer.render(scene, camera);
  if (fr % 2 === 0) updateLabels(); // refresh label positions every 2 frames
  fr++;
})();

// INIT
camUp();
setMode('hc');
initKmlImport();
setTimeout(() => { document.getElementById('ld').style.display = 'none'; }, 500);
