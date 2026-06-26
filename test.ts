const getGaussSum = (input: number[]) => {
  const lastNum = input[input.length - 1] ?? 0

  return ((lastNum + 1) * lastNum) / 2
}

type RemoveRandomIndexesArg = {
  input: number[]
  countOfIndexes: number
}

const removeRandomIndexes = ({
  input,
  countOfIndexes,
}: RemoveRandomIndexesArg) => {
  for (let i = 0; i < countOfIndexes; i++) {
    input.splice(Math.floor(Math.random() * input.length), 1)
  }
  return input
}

const arr = removeRandomIndexes({
  input: Array.from({ length: 1000000 }, (_, i) => i),
  countOfIndexes: 3,
})

// O(n - k) where k missing elements
let findMissingNumberOps = 0
const findMissingNumber = (input: number[]) => {
  const res = input.reduce<{
    missed: number[]
    numbers: number[]
    sum: number
  }>(
    (acc, curr, index) => {
      findMissingNumberOps++
      acc.numbers.push(curr)

      const gaussSum = getGaussSum(acc.numbers)

      acc.sum = acc.sum + curr

      if (gaussSum !== acc.sum) {
        const determiner = gaussSum - acc.sum
        if (determiner >= curr) {
          const prev = acc.numbers[index - 1] ?? 0
          const elementsMissed = curr - prev
          for (let i = 1; i < elementsMissed; i++) {
            findMissingNumberOps++
            acc.missed.push(prev + i)
            acc.sum = acc.sum + prev + i
          }
        } else {
          acc.missed.push(determiner)
          acc.sum = acc.sum + determiner
        }
      }

      return acc
    },
    { missed: [], numbers: [], sum: 0 },
  )

  return res.missed
}

//O(k * log n)
let binarySearchMissingElementsOps = 0
const binarySearchMissingElements = (
  input: number[],
  firstItem: number = 1,
) => {
  const missing: number[] = []

  const findShift = (start: number, shift: number) => {
    let left = start
    let right = input.length
    while (left < right) {
      binarySearchMissingElementsOps++
      const mid = Math.floor((left + right) / 2)

      if (input[mid] == null) {
        break
      }

      const isShifted = input[mid] - (firstItem + mid) > shift

      if (isShifted) {
        right = mid
      } else {
        left = mid + 1
      }
    }

    return left
  }

  let pos = 0
  let shift = 0

  while (pos < input.length) {
    binarySearchMissingElementsOps++
    const next = findShift(pos, shift)

    if (next === input.length || input[next] == null) {
      break
    }

    const newShift = input[next] - (firstItem + next)

    for (let i = shift; i < newShift; i++) {
      missing.push(firstItem + next + i)
    }

    shift = newShift
    pos = next + 1
  }

  return missing
}

console.log(findMissingNumber(arr), binarySearchMissingElements(arr, arr[0]), {
  binaryOps: binarySearchMissingElementsOps,
  linearOps: findMissingNumberOps,
})
