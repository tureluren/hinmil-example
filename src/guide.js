// Code from Professor Frisby's Mostly Adequate Guide to Functional Programming
// (chapters 5, 7 and 8, and appendix A), checked by HinMil.
// https://github.com/MostlyAdequate/mostly-adequate-guide

// curry :: ((a, b, ...) -> z) -> a -> b -> ... -> z
const curry = (fn) => {
  const arity = fn.length;
  return function $curry(...args) {
    if (args.length < arity) {
      return $curry.bind(null, ...args);
    }
    return fn.call(null, ...args);
  };
};

// compose :: ((y -> z), (x -> y), ..., (a -> b)) -> a -> z
const compose = (...fns) => (...args) =>
  fns.reduceRight((res, fn) => [fn.call(null, ...res)], args)[0];

// ::constraint Functor f { f :: { map :: f a ~> (a -> b) -> f b } }

// map :: Functor f => (a -> b) -> f a -> f b
const map = curry((fn, f) => f.map(fn));

// filter :: (a -> Boolean) -> [a] -> [a]
const filter = curry((fn, xs) => xs.filter(fn));

// replace :: RegExp -> String -> String -> String
const replace = curry((re, rpl, str) => str.replace(re, rpl));

// split :: String -> String -> [String]
const split = curry((sep, str) => str.split(sep));

// intercalate :: String -> [String] -> String
const intercalate = curry((str, xs) => xs.join(str));

// toLower :: String -> String
const toLower = s => s.toLowerCase();

// strLength :: String -> Number
const strLength = s => s.length;

// Maybe :: Just a | Nothing

class Just {
  // Just :: a -> Maybe a
  constructor(x) { this.$value = x; }

  // Maybe#map :: Maybe a ~> (a -> b) -> Maybe b
  map(fn) { return new Just(fn(this.$value)); }
}

// Nothing :: Maybe a
class Nothing {
  map(_fn) { return this; }
}

// safeHead :: [a] -> Maybe a
const safeHead = xs => (xs.length > 0 ? new Just(xs[0]) : new Nothing());

// Post :: { title :: String, body :: String, status :: 'draft' | 'published' }

// ✗ The bug from chapter 5: split gives a [String], toLower wants a String.
//   The guide's fix is map(toLower).
// dasherize :: String -> String
const dasherize = compose(
  intercalate('-'),
  toLower,
  split(' '),
  replace(/\s{2,}/ig, ' '),
);

// published :: [Post] -> [Post]
const published = filter(post => post.status === 'published');

// No signatures needed here: hover to see what HinMil infers.
const slugs = compose(map(post => dasherize(post.title)), published);
const latestSlug = compose(safeHead, slugs);

// ✗ 'publised' is not one of 'draft' | 'published'.
// draft :: Post
const draft = { title: 'Hindley-Milner and me', body: '...', status: 'publised' };

// ✗ The same map works on a Maybe, but strLength gives a Number, not a String.
// slugLength :: [Post] -> Maybe String
const slugLength = compose(map(strLength), latestSlug);
