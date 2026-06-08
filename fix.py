with open("app/target-digits/[level]/page.tsx", "r") as f:
    text = f.read()

prefix = text.rsplit('<Link href="/target-digits">', 1)[0]
suffix = """<Link href="/target-digits">
                     <button className="w-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 py-4 rounded-2xl font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                        {GERMAN_TEXTS.targetDigits.game.backToMenu}
                     </button>
                  </Link>
               </div>
            </div>
         </div>
      )}
    </div>
  );
}
"""

with open("app/target-digits/[level]/page.tsx", "w") as f:
    f.write(prefix + suffix)
