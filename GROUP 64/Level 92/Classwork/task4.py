"შექმენით ფუქნცია სახელად case_swap რომელიც მიიღებს სიტყვას, ფუნქციამ ყველა დიდი ანბანის ასო უნდა გარდაქმნას პატარად და პირიქით, ხოლო სხვა სახის სიმბოლები იგივე უნდა დარჩეს (.upper(), .lower() მეთოდების გამოყენების გარეშე)"

def small_to_big_vice_versa(word):
    res = " "

    for num in word:
        code = ord(num)

        if 65 <= code <= 90:
            res += chr(code + 32)

        elif 97 <= code <= 122:
            res += chr(code - 32)

        else:
            res += num

    return res
