# Quick Sort
# აირჩევა ელემენტი სიიდან, შემდეგ, სია იყოფა სამ დანაწილებულ სიებად(Left, Middle, Right), ამ ელემენტის მიხედვით გადააადგილდებიან დანარჩენი ელემენტები სიებში, ანუ, თუ ამ ელემენტზე ნაკლებია მომდევნო ელემენტი გადავა Left სიაში, თუ ტოლია Middle, და თუ მეტია Right, ბოლოს კი, ეს სიები კონკარტინაციის წყალობით ერთდებიან 
def quick_sort(arr):
    if len(arr) <= 1:
        return arr

    pivot = arr[len(arr) // 2]
    left = []
    middle = []
    right = []

    for x in arr:
        if x < pivot:
            left.append(x)
        elif x == pivot:
            middle.append(x)
        else:
            right.append(x)
    return quick_sort(left) + middle + quick_sort(right)

numbers = [12, 7, 14, 9, 10, 11]
print("Before Quick Sort:", numbers)
sorted_numbers = quick_sort(numbers)
print("After Quick Sort:", sorted_numbers)



# Merge Sort
# სია იყოფა ორ ნაწილად(Left, Right) და აგრძელებს ამ ორივე მხარის უფრო მეტად დაყოფას ვერტიკალურად მანამ სანამ, მხოლოდ 2 მონაცემი არ დარჩება ყველა განაყოფში, შემდეგ, ის ადარებს ამ ორ დარჩენილ მონაცემს, და იწყებს მონაცემების "აკრეფას" უკუსვლით, ანუ, ამ დაწვრილებულ სიას ისევ ასქელებს მაგრამ უკვე დალაგებულ, ზრდადობით ფორმატში მანამ სანამ ეს თავდაპირველად გაყოფილი მარჯვენა და მარცხენა მხარე არ გაერთიანდება
def merge_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] < right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result

numbers = [12, 7, 14, 9, 10, 11]
print("Before Merge Sort:", numbers)
sorted_numbers = merge_sort(numbers)
print("After Merge Sort:", sorted_numbers)