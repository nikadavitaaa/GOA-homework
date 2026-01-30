def caesar_cipher(text, shift):
    result = ""

    for char in text:
        if 'a' <= char <= 'z':
            ascii_code = ord(char)
            shifted = ((ascii_code - ord('a') + shift) % 26) + ord('a')
            result += chr(shifted)
        elif 'A' <= char <= 'Z':
            ascii_code = ord(char)
            shifted = ((ascii_code - ord('A') + shift) % 26) + ord('A')
            result += chr(shifted)
        else:
            result += char
    return result

print(caesar_cipher("abc", 2))
print(caesar_cipher("Hello, World!", 3))
