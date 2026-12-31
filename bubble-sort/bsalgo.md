### Algorithm of Bubble Sort
Let's have a final look at the consolidated algorithm to sort an array of N elements:

  - **STEP 1** : Start with i at the first index of the array.

  - **STEP 2** : Compare the i<sup>th</sup> and (i+1)<sup>th</sup> elements. If the i<sup>th</sup> element is greater than the (i+1)<sup>th</sup> element, swap them. Move i one position to the right and repeat until i reaches the second last index. This is one pass.

  - **STEP 3** : Repeat steps 1 and 2 for a total of N-1 passes to attain the final sorted array.

### Demonstration of Bubble Sort Algorithm
<iframe src="https://www.youtube.com/embed/aFjElrUB0Qw" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>

### Iteration by Iteration Visualization of Bubble Sort
<img src="images/bubble.png"/>

### Observations

From the above observations, we can conclude that after the T<sup>th</sup> iteration, we will have the T<sup>th</sup> largest element placed at its correct position. If we have N elements in a given array, we would therefore have to run N-1 iterations to place all the elements in their correct place and completely sort the array.

Notice that after N-1 iterations, N-1 elements will be in their correct positions, so the one element left will automatically have no choice but to already be in its correct position as well!

Look at the picture above and work out the result of each iteration. See if it matches the picture, and notice which elements keep getting placed correctly after each iteration! 
