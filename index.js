
let checkboxes = document.querySelectorAll("input[name='city']")
let check_boxes_job_type = document.querySelectorAll("input[name='job_type']")
let check_boxes_workplace = document.querySelectorAll("input[name='workplace']")
let sections = document.querySelectorAll(".sections")

function apply()

    {
    let checked_cities = Array.from(checkboxes)
    .filter(c => c.checked)
    .map(c => c.id)


    let job_types = Array.from(check_boxes_job_type)
    .filter(j => j.checked)
    .map(j => j.id)

    let workp = Array.from(check_boxes_workplace)
    .filter(w => w.checked)
    .map(w => w.id)


    let count = 0 ;


    sections.forEach(section =>
    {
        let citymatch = checked_cities.length == 0 ||  checked_cities.some(city => section.classList.contains(city));
        let jobmatch =   job_types.length == 0 || job_types.some(job_type => section.classList.contains(job_type));
        let workplace_match = workp.length == 0 || workp.some(workplace => section.classList.contains(workplace))
        
        if (citymatch && jobmatch && workplace_match)
        {
            section.style.display = "inline-block"
            count+=1
        }else{
            section.style.display = "none"
        }


    })

            if (count == 0)
        {
            alert("No jobs found")
        }


    }


checkboxes.forEach(cb =>  cb.addEventListener("change",apply))
check_boxes_job_type.forEach(cb => cb.addEventListener("change",apply))
check_boxes_workplace.forEach(cb => cb.addEventListener("change",apply))

apply()


let buttons = document.querySelectorAll(".btns")

let buttons_arr = Array.from(buttons)

buttons_arr.forEach(btn => 

    {
        btn.addEventListener("mouseover",event =>
        {
            event.target.style.backgroundColor = "rgb(35, 76, 106)";
        })
        
        btn.addEventListener("mouseout",event =>
        {
            event.target.style.backgroundColor = "rgb(93, 133, 163)";
        })

        }
    )
