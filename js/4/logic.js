const manager = createGradeManager();
document.getElementById("add").onclick = () => {
  manager.addStudent({
    name: $("name").value,
    math: Number($("math").value),
    english: Number($("english").value)
  });

  render.show(manager.getAll());
};

$("show-math-avg").onclick = () => {
  render.show(manager.getAverage("math"));
};

$("show-eng-avg").onclick = () => {
  render.show(manager.getAverage("english"));
};

$("show-eng-rank").onclick = () => {
  render.show(manager.getRankList("english"));
};

$("search").oninput = (e) => {
  render.show(manager.search(e.target.value));
};
//自己
function GradeManager() {
  this.students = [];
}

GradeManager.prototype.addStudent = function (student) {
  this.students.push(student);
};

GradeManager.prototype.getAll = function () {
  return [...this.students];
};

function createGradeManager() {
  return new GradeManager();
}

const manager = createGradeManager();
manager.addStudent({ name: "张三", math: 100, english: 90 });
console.log(manager.getAll()); // [{ name: "张三", math: 100, english: 90 }]