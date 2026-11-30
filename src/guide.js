// curry :: ((a, b, ...) -> z) -> a -> b -> ... -> z
const curry = fn => function $curry(...args) {
  return args.length < fn.length ? $curry.bind(null, ...args) : fn(...args);
};

// compose :: ((y -> z), (x -> y), ..., (a -> b)) -> a -> z
const compose = (...fns) => x => fns.reduceRight((acc, fn) => fn(acc), x);

// ::constraint Functor f { f :: { map :: f a ~> (a -> b) -> f b } }

// map :: Functor f => (a -> b) -> f a -> f b
const map = curry((fn, f) => f.map(fn));

// split :: String -> String -> [String]
const split = curry((sep, str) => str.split(sep));

// intercalate :: String -> [String] -> String
const intercalate = curry((str, xs) => xs.join(str));

// toLower :: String -> String
const toLower = s => s.toLowerCase();

// Maybe :: Just a | Nothing

class Just {
  // Just :: a -> Maybe a
  constructor(x) { this.$value = x; }
  // Maybe#map :: Maybe a ~> (a -> b) -> Maybe b
  map(fn) { return new Just(fn(this.$value)); }
}

// Nothing :: Maybe a
class Nothing { map(_fn) { return this; } }

// safeHead :: [a] -> Maybe a
const safeHead = xs => (xs.length > 0 ? new Just(xs[0]) : new Nothing());

// Post :: { title :: String, status :: 'draft' | 'published' }

// dasherize :: String -> String
const dasherize = compose(intercalate('-'), toLower, split(' '));

// published :: [Post] -> [Post]
const published = posts => posts.filter(post => post.status === 'published');

const slugs = compose(map(post => dasherize(post.title)), published);
const latestSlug = compose(safeHead, slugs);

// draft :: Post
const draft = { title: 'Hindley-Milner and me', status: 'publised' };

// slugLength :: [Post] -> Maybe String
const slugLength = compose(map(s => s.length), latestSlug);
