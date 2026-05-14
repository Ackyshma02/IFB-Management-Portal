
OrgChart.templates.ana.plus = 
    `<circle cx="15" cy="15" r="15" fill="#ffffff" stroke="#aeaeae" stroke-width="1"></circle>
    <text text-anchor="middle" style="font-size: 18px;cursor:pointer;" fill="#757575" x="15" y="22">{collapsed-children-count}</text>`;

OrgChart.templates.itTemplate = Object.assign({}, OrgChart.templates.ana);
OrgChart.templates.itTemplate.nodeMenuButton = "";
OrgChart.templates.itTemplate.nodeCircleMenuButton = {
    radius: 18,
    x: 250,
    y: 60,
    color: '#fff',
    stroke: '#aeaeae'
};

OrgChart.templates.invisibleGroup.padding = [20, 0, 0, 0];

let options = getOptions();
const chart = new OrgChart(document.getElementById("tree"), {
    mouseScrool: OrgChart.action.ctrlZoom,
    scaleInitial: options.scaleInitial,
    enableSearch: options.enableSearch,
    template: "ana",
    enableDragDrop: true,
    assistantSeparation: 170,
    nodeCircleMenu: {
        details: {
            icon: OrgChart.icon.details(24, 24, '#aeaeae'),
            text: "Details",
            color: "white"
        },
        edit: {
            icon: OrgChart.icon.edit(24, 24, '#aeaeae'),
            text: "Edit node",
            color: "white"
        },
        add: {
            icon: OrgChart.icon.add(24, 24, '#aeaeae'),
            text: "Add node",
            color: "white"
        },
        remove: {
            icon: OrgChart.icon.remove(24, 24, '#aeaeae'),
            text: "Remove node",
            color: '#fff',
        },
        addLink: {
            icon: OrgChart.icon.link(24, 24, '#aeaeae'),
            text: "Add C link(drag and drop)",
            color: '#fff',
            draggable: true
        }
    },
    menu: {
        pdfPreview: {
            text: "Export to PDF",
            icon: OrgChart.icon.pdf(24, 24, '#7A7A7A'),
            onClick: preview
        },
        csv: { text: "Save as CSV" }
    },
    nodeMenu: {
        details: { text: "Details" },
        edit: { text: "Edit" },
        add: { text: "Add" },
        remove: { text: "Remove" }
    },
    align: OrgChart.ORIENTATION,
    toolbar: {
        fullScreen: true,
        zoom: true,
        fit: true,
        expandAll: true
    },
    nodeBinding: {
        field_0: "name",
        field_1: "title",
        img_0: "img"
    },
    tags: {
        "top-management": {
            template: "invisibleGroup",
            subTreeConfig: {
                orientation: OrgChart.orientation.bottom,
                collapse: {
                    level: 1
                }
            }
        },
        "it-team": {
            subTreeConfig: {
                layout: OrgChart.mixed,
                collapse: {
                    level: 1
                }
            },
        },
        "hr-team": {
            subTreeConfig: {
                layout: OrgChart.treeRightOffset,
                collapse: {
                    level: 1
                }
            },
        },
        "sales-team": {
            subTreeConfig: {
                layout: OrgChart.treeLeftOffset,
                collapse: {
                    level: 1
                }
            },
        },
        "seo-menu": {
            nodeMenu: {
                addSharholder: { text: "Add new sharholder", icon: OrgChart.icon.add(24, 24, "#7A7A7A"), onClick: addSharholder },
                addDepartment: { text: "Add new department", icon: OrgChart.icon.add(24, 24, "#7A7A7A"), onClick: addDepartment },
                addAssistant: { text: "Add new assitsant", icon: OrgChart.icon.add(24, 24, "#7A7A7A"), onClick: addAssistant },
                edit: { text: "Edit" },
                details: { text: "Details" },
            }
        },
        "menu-without-add": {
            nodeMenu: {
                details: { text: "Details" },
                edit: { text: "Edit" },
                remove: { text: "Remove" }
            }
        },
        "department": {
            template: "group",
            nodeMenu: {
                addManager: { text: "Add new manager", icon: OrgChart.icon.add(24, 24, "#7A7A7A"), onClick: addManager },
                remove: { text: "Remove department" },
                edit: { text: "Edit department" },
                nodePdfPreview: { text: "Export department to PDF", icon: OrgChart.icon.pdf(24, 24, "#7A7A7A"), onClick: nodePdfPreview }
            }
        },
        "it-team-member": {
            template: "itTemplate",
        }
    },
    clinks: [
       
        { from: 7, to: 9
        
        },
       
        { from: 15, to: 9
        
        },

        { from: 11, to: 18
        
        },



        
    ]
});

chart.nodeCircleMenuUI.on('click', function (sender, args) {
    switch (args.menuItem.text) {
        case "Details": chart.editUI.show(args.nodeId, true);
            break;
        case "Add node": {
            let id = chart.generateId();
            chart.addNode({ id: id, pid: args.nodeId, tags: ["it-team-member"] });
        }
            break;
        case "Edit node": chart.editUI.show(args.nodeId);
            break;
        case "Remove node": chart.removeNode(args.nodeId);
            break;
        default:
    };
});

chart.nodeCircleMenuUI.on('drop', function (sender, args) {
    chart.addClink(args.from, args.to).draw(OrgChart.action.update);
});

chart.on("added", function (sender, id) {
    sender.editUI.show(id);
});

chart.on('drop', function (sender, draggedNodeId, droppedNodeId) {
    let draggedNode = sender.getNode(draggedNodeId);
    let droppedNode = sender.getNode(droppedNodeId);
    if (droppedNode != undefined) {
        if (droppedNode.tags.indexOf("department") != -1 && draggedNode.tags.indexOf("department") == -1) {
            let draggedNodeData = sender.get(draggedNode.id);
            draggedNodeData.pid = null;
            draggedNodeData.stpid = droppedNode.id;
            sender.updateNode(draggedNodeData);
            return false;
        }
    }

});

chart.on('exportstart', function (sender, args) {
    args.styles = document.getElementById('myStyles').outerHTML;
});

chart.load([
    { id: "top-management", tags: ["top-management"] },
    { id: "hr-team", pid: "top-management", tags: ["hr-team", "department"], name: "" },
    { id: "it-team", pid: "top-management", tags: ["it-team", "department"], name: "" },
    { id: "sales-team", pid: "top-management", tags: ["sales-team", "department"], name: "" },
    { id: "ind-desg", pid: "top-management", tags: ["ind-desg", "department"], name: "" },
    { id: "supply-chain", pid: "top-management", tags: ["supply-chain", "department"], lcn: "supply-chain", name: "" },

    { id: "strategic-sourcing", pid: "top-management", tags: ["strategic-sourcing", "department"], name: "" },

    { id: 1, stpid: "top-management", name: "Rajshankar Ray", title: "HAD", img:"https://cdn-icons-png.flaticon.com/128/1308/1308491.png", tags: ["seo-menu"] },
   

    { id: 4, stpid: "hr-team", name: "B M Shetye", title: "ESG/ Green Initiative", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    { id: 5, pid: 4, name: "Neeraj Mech", title: "Green Initiative", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
   
    { id: 6, stpid: "ind-desg", name: "Seungki Bae", title: "Industrial Design", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    
    { id: 7, stpid: "supply-chain", name: "Vilas Kamath", title: "Supply Chain", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    
    { id: 9, stpid: "strategic-sourcing", name: "Jitender Mohil", title: "Strategic Sourcing", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
   

    { id: 11, stpid: "it-team", name: "Hwan Joo Myung", tags: ["it-team-member"], title: "R&D", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
   

    { id: 15, stpid: "sales-team", name: "Pawan Koul", title: "Plant Head", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    { id: 16, pid: 15, name: "Dinesh Nerkar", title: "Vendor Management", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    { id: 17, pid: 15, name: "P. Nandan", title: "Manufacturing", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    { id: 19, pid: 15, name: "Gautam Joshi", title: "Information Technology", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    { id: 20, pid: 15, name: "P Bal", title: "Administration", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png" },
    { id: 18, pid: "top-management", name: "Oscar Pereira", title: "Testing and Validation", img: "https://cdn-icons-png.flaticon.com/128/1308/1308491.png", tags: ["assistant", "menu-without-add"] }
]);

function preview() {
    OrgChart.pdfPrevUI.show(chart, {
        format: 'A4'
    });
}

function nodePdfPreview(nodeId) {
    OrgChart.pdfPrevUI.show(chart, {
        format: 'A4',
        nodeId: nodeId
    });
}

function addSharholder(nodeId) {
    chart.addNode({ id: OrgChart.randomId(), pid: nodeId, tags: ["menu-without-add"] });
}

function addAssistant(nodeId) {
    let node = chart.getNode(nodeId);
    let data = { id: OrgChart.randomId(), pid: node.stParent.id, tags: ["assistant"] };
    chart.addNode(data);
}


function addDepartment(nodeId) {
    let node = chart.getNode(nodeId);
    let data = { id: OrgChart.randomId(), pid: node.stParent.id, tags: ["department"] };
    chart.addNode(data);
}

function addManager(nodeId) {
    chart.addNode({ id: OrgChart.randomId(), stpid: nodeId });
}

function getOptions(){
    const searchParams = new URLSearchParams(window.location.search);
    let fit = searchParams.get('fit');
    let enableSearch = true;
    let scaleInitial = 1;
    if (fit == 'yes'){
        enableSearch = false;
        scaleInitial = OrgChart.match.boundary;
    }
    return {enableSearch, scaleInitial};
}
