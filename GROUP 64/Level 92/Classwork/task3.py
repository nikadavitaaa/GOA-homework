"შექმენით სორტირების ალგორითმი თქვენი ხელით, (ჩასმის ხერხით სორტირება) კომენტარებით დაწერეთ თუ როგორ მუშაობს და როგორ შეგვიძლია ვმართოთ დალაგება ზრდადობით მოხდება თუ კლებადობით"

nums = [1, 4, 6, 2, 54, 5, 23]

def sort_func(nums):
    for num in range(len(nums)):
        for j in range(len(nums)):
            if nums[j] > nums[j + 1]:
                temp = nums[j]
                nums[j] = nums[j + 1]
                nums[j + 1] = temp
    return nums