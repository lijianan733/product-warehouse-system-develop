/**
 * 和Panel_L.js连在一起用。做treePanel的子节点 全选、半选、没选中 样式。
 * 半选样式是 x-tree-checkbox-noall
 * 
 * 下面是重写了 getNode方法。
 */
Ext.define('Ext.ux.view.HalfCheckTree',{
	extend : 'Ext.tree.View',
	alias: 'widget.halfcheckview',
	
 	getNode: function(nodeInfo, dataRow) {
 		var me = this;
        var fly,
            result = this.callParent(arguments);

        if (result && result.tagName) {
            if (dataRow) {
                if (!(fly = Ext.fly(result)).is(this.dataRowSelector)) {
                    return fly.down(this.dataRowSelector, true);
                }
            } else if (dataRow === false) {
                if (!(fly = Ext.fly(result)).is(this.itemSelector)) {
                    return fly.up(this.itemSelector, null, true);
                }
            }
        }
        if(result && result.getAttribute('data-recordid')){
        	var id = Number(result.getAttribute('data-recordid'));
        	var record = me.store.getById(id);
			var count = 0;
			if(record != null && record.hasChildNodes()){
				record.eachChild(function(child){
//				record.data.children.forEach(function(child){
					if(child.get('checked')){
						count++;
					}
				});
				if(count > 0 && count < record.childNodes.length){
					if(! Ext.fly(result).down('input').hasCls('x-tree-checkbox-noall'))
					Ext.fly(result).down('input').addCls('x-tree-checkbox-noall');
				}
				else {
					if(Ext.fly(result).down('input').hasCls('x-tree-checkbox-noall'))
					Ext.fly(result).down('input').removeCls('x-tree-checkbox-noall');
				}
			}
			if(record != null && record.parentNode != null){
				var parentNode = record.parentNode;
				if(parentNode.get('checked') != null){
					parentNode.eachChild(function(child){
						if(child.get('checked')){
							count++;
						}
					});
					var htm = me.getNode(parentNode);
					if(count > 0 && count < parentNode.childNodes.length){
						if(Ext.fly(htm) != null && ! Ext.fly(htm).down('input').hasCls('x-tree-checkbox-noall'))
						Ext.fly(htm).down('input').addCls('x-tree-checkbox-noall');
					}
					else {
						if(Ext.fly(htm) != null && Ext.fly(htm).down('input').hasCls('x-tree-checkbox-noall'))
						Ext.fly(htm).down('input').removeCls('x-tree-checkbox-noall');
					}
				}
			}
        }
        return result;
    }
	
});