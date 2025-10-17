const bodyNodes = () => {
    const nodes = document.createNodeIterator(document.body, NodeFilter.SHOW_ALL, null, false);
    let currentNode
    while (currentNode = nodes.nextNode()) {
        console.log(currentNode);
    }
};
bodyNodes();
