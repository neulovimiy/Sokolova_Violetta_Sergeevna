#!/usr/bin/env bash
# Создание веток стадий 02–08 жизненного цикла (ГОСТ Р 59793-2021) и слияние их в develop.
# Запускать из корня репозитория в Git Bash после того, как вручную выполнены шаги с веткой stage/01-trebovaniya.
set -e
git switch develop
make_stage () {
  local branch="$1"; local msg="$2"; shift 2
  git switch -c "$branch" develop
  git add "$@"
  git commit -m "$msg"
  git switch develop
  git merge --no-ff "$branch" -m "Слияние $branch в develop"
}
make_stage stage/02-koncepciya            "Стадия 2: концепция системы"            docs/02_koncepciya.md
make_stage stage/03-tz                    "Стадия 3: техническое задание"          docs/03_TZ.md
make_stage stage/04-eskiz                 "Стадия 4: эскизный проект"              docs/04_eskizny_proekt.md
make_stage stage/05-tehproekt             "Стадия 5: технический проект"           docs/05_tehnicheskiy_proekt.md
make_stage stage/06-rabochaya-dokumentaciya "Стадия 6: прототип, тесты, руководство" src tests docs/06_rukovodstvo_polzovatelya.md
make_stage stage/07-vvod                  "Стадия 7: программа и методика испытаний" docs/07_programma_ispytaniy.md
make_stage stage/08-soprovozhdenie        "Стадия 8: регламент сопровождения"      docs/08_soprovozhdenie.md CHANGELOG.md scripts
git log --oneline --graph --all
