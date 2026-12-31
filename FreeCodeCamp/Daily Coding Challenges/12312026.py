def parse_italics(markdown):
    result = ''
    last_position = 0
    length = len(markdown)
    i = 0
    
    while i < length:
        next_character = 0

        if markdown[i] == '*':
            if i < length - 1 and not markdown[i + 1] == ' ':
                next_character = markdown.find('*', i + 1)

        if markdown[i] == '_':
            if i < length - 1 and not markdown[i + 1] == ' ':
                next_character = markdown.find('_', i + 1)

        if next_character > 0 and not markdown[next_character - 1] == ' ': 
            result += '<i>' + markdown[i+1:next_character] + '</i>'
            i = next_character + 1
        else:
            result += markdown[i]
            i += 1

        
    if len(result) == 0:
        return markdown
    else:
        return result

print(parse_italics("_This is also italic_"))
print(parse_italics("*This is not italic *"))
print(parse_italics("The *quick* brown fox _jumps_ over the *lazy* dog."))
