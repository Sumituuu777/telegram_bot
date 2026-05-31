const { Telegraf } = require('telegraf')
const { message } = require('telegraf/filters')
require('dotenv').config()

const bot = new Telegraf(process.env.BOT_TOKEN)
bot.start((ctx) => ctx.reply(
    `Welcome
    here is a menu to get started:-
    " binarysearch.cpp " => c++ code for binary search     
    " mergesort.cpp " => c++ code for mergesort     
    " /help " => contact us- sumit.ydv.kumar2006@gmail.com     
    Try sending any sticker     

    `))


const binarySearch=`#include <iostream>
#include <vector>

// Returns the index of the target if found; otherwise, returns -1
int binarySearch(const std::vector<int>& arr, int target) {
    int left = 0;
    int right = arr.size() - 1;

    while (left <= right) {
        // Prevents potential integer overflow compared to (left + right) / 2
        int mid = left + (right - left) / 2;

        // Check if target is present at mid
        if (arr[mid] == target) {
            return mid;
        }

        // If target is greater, ignore the left half
        if (arr[mid] < target) {
            left = mid + 1;
        } 
        // If target is smaller, ignore the right half
        else {
            right = mid - 1;
        }
    }

    // Element was not present in the vector
    return -1;
}

int main() {
    // The input array MUST be sorted for binary search to work
    std::vector<int> numbers = {2, 4, 7, 9, 10, 13, 20};
    int target = 13;

    int result = binarySearch(numbers, target);

    if (result != -1) {
        std::cout << "Element found at index: " << result << std::endl;
    } else {
        std::cout << "Element not found in the array." << std::endl;
    }

    return 0;
}`


const mergeSort=`#include <iostream>
#include <vector>

// Merges two subarrays of arr[].
// First subarray is arr[left..mid]
// Second subarray is arr[mid+1..right]
void merge(std::vector<int>& arr, int left, int mid, int right) {
    int n1 = mid - left + 1;
    int n2 = right - mid;

    // Create temporary vectors to hold the split data
    std::vector<int> L(n1);
    std::vector<int> R(n2);

    // Copy data to temporary vectors
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    // Merge the temporary vectors back into arr[left..right]
    int i = 0; // Initial index of first subarray
    int j = 0; // Initial index of second subarray
    int k = left; // Initial index of merged subarray

    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k] = L[i];
            i++;
        } else {
            arr[k] = R[j];
            j++;
        }
        k++;
    }

    // Copy the remaining elements of L[], if there are any
    while (i < n1) {
        arr[k] = L[i];
        i++;
        k++;
    }

    // Copy the remaining elements of R[], if there are any
    while (j < n2) {
        arr[k] = R[j];
        j++;
        k++;
    }
}

// Main function that implements Merge Sort
// left is for left index and right is right index of the sub-array of arr to be sorted
void mergeSort(std::vector<int>& arr, int left, int right) {
    if (left >= right) return; // Base case: region has 0 or 1 element

    int mid = left + (right - left) / 2;

    // Sort first and second halves
    mergeSort(arr, left, mid);
    mergeSort(arr, mid + 1, right);

    // Merge the sorted halves
    merge(arr, left, mid, right);
}

// Helper function to print the vector
void printVector(const std::vector<int>& arr) {
    for (int num : arr) {
        std::cout << num << " ";
    }
    std::cout << "\n";
}

int main() {
    std::vector<int> data = {12, 11, 13, 5, 6, 7};

    std::cout << "Original array: ";
    printVector(data);

    mergeSort(data, 0, data.size() - 1);

    std::cout << "Sorted array: ";
    printVector(data);

    return 0;
}`


bot.help((ctx) => ctx.reply('contact us- sumit.ydv.kumar2006@gmail.com '))
bot.on(message('sticker'), (ctx) => ctx.reply(
    `❤️
     A heart for you c'uaz you actually tried !.
    `))
bot.hears('hi', (ctx) => ctx.reply('Hey there !!'))
bot.hears('binarysearch.cpp', (ctx) => ctx.reply(binarySearch))
bot.hears('mergesort.cpp', (ctx) => ctx.reply(mergeSort))


bot.launch()