def merge(left, right):
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result

def Merch_sort(arr):
    if len(arr) <= 1:
        return arr

    mid = len(arr) // 2
    left = Merch_sort(arr[:mid])
    right = Merch_sort(arr[mid:])

    return merge(left, right)


'''Merge_sort არის დასეორტვის ისეთი ხერხი(დრუჟბა) რომელიც, მოცემულ სიას ყოფს ორ მხარედ და აგრძელებს ამ ორივე მხრის უფრო მეტად დაწვრილებას ვერტიკალურად მანამ სანამ, მხოლოდ 2 მონაცემი არ დარჩება,შემდეგ, ის ადარებს ამ ორ დარჩენილ მონაცემს,და იწყებს მონაცემების 'აკრეფას' უკუსვლით, ანუ, ამ დაწვრილებულ სიას ისევ ასქელებს მაგრამ უკვე დალაგებულ, ზრდადობით ფორმატში მანამ სანამ ეს თავდაპირველად გაყოფილი მარჯვენა და მარცხენა მხარე არ გაერთიანდება'''