# hw06-reading

`node reading.js` შედეგი:

```
Day 1: 11 pages, total 11
Day 2: 12 pages, total 23
Day 3: 13 pages, total 36
Day 4: rest day
Day 5: 15 pages, total 51
Day 6: 16 pages, total 67
Day 7: 17 pages, total 84
Total pages: 84
Days with more than 13 pages: 3
Average per reading day: 14
The 200-page book takes 14 days at 15 pages a day.
```

## მიკვლევის ცხრილი (for ციკლის პირველი სამი ნაბიჯი)

| ნაბიჯი | day | pages (10 + day) | sum ნაბიჯის შემდეგ | bigDays |
|---|---|---|---|---|
| 1 | 1 | 11 | 0 + 11 = 11 | 0 |
| 2 | 2 | 12 | 11 + 12 = 23 | 0 |
| 3 | 3 | 13 | 23 + 13 = 36 | 0 (13 არ არის 13-ზე მეტი) |

## შენიშვნები

- მე-4 დღე `continue`-თ გამოტოვებულია, ამიტომ ჯამი 84-ია და საშუალო იყოფა 6 წაკითხულ დღეზე: 84 / 6 = 14.
- `while` ციკლი მთავრდება, რადგან `pagesRead` ყოველ ნაბიჯზე 15-ით იზრდება: 13 დღეში 195 გვერდია (200-ზე ნაკლები), მე-14 დღეს 210.
