/**
 * treePanel重写 用来做 全选中 子节点半选中 没选中 分别不同的checked样式的效果。
 * 下面是监听checkedchange方法，和 Tree_L.js连在一起用。
 * 半选中的样式是   x-tree-checkbox-noall
 */
Ext.define('Ext.ux.tree.HalfCheckPanel', {
    extend: 'Ext.tree.Panel'
    ,
    alias: 'widget.halfcheckpanel',
    alternateClassName: ['Ext.tree.QppTreePanel', 'Ext.QppTreePanel'],
    requires: ['Ext.ux.view.HalfCheckTree'],
    viewType: 'halfcheckview',




    initComponent: function() {

        var me = this;

        me.callParent();

        me.on('checkChange',this.checkChange);
        me.on('load',this.loadStore);
        me.getView().on('refresh',function(treeView){
        	me.refreshView(treeView);
        });
    },
    refreshView :function(treeView){
    	var me = this;
    	var rootNode = me.getStore().getRootNode();
    	if(!Ext.isEmpty(treeView)&& !Ext.isEmpty(rootNode.childNodes)){
    		me.loadStore(me.getStore(),me.getStore().getRootNode( ));
    	}
    },

    loadStore : function(store,rootNode,successful){
    	if(rootNode.hasChildNodes()){
    		this.setCheckTree(rootNode);
    	}
    },
    setCheckTree : function(Node){
    		var me = this;
    		var sum = 0;
    		var maxsum = 0 ;
			Node.eachChild(function(child){

				if(child.hasChildNodes()){
					var ggt = me.setCheckTree(child);
					if (ggt == 1){
						sum ++;
					} else if( ggt == 3){
						maxsum = 3;
					}
				}else if(child.get('checked')){
					sum++;
				}
			});
			if(maxsum == 3){
				if(me.getView().getNode(Node)){
					Ext.fly(me.getView().getNode(Node)).down('input').addCls('x-tree-checkbox-noall');
				}
				return 3;
			}else if(sum > 0 && sum < Node.childNodes.length){
				if(me.getView().getNode(Node)){
					Ext.fly(me.getView().getNode(Node)).down('input').addCls('x-tree-checkbox-noall');
				}
				return 3;
			}else if(sum == 0 ){
				return  0;
			} else if (sum == Node.childNodes.length){
				return 1;
			}
    },
    checkChange: function (node, state, eOpts ){
		var me = this;
		function setChild(node){
			if(!node.hasChildNodes()){
				return;
			}
			node.eachChild(function(child){
				child.set('checked',state);
				setChild(child);
			});
		}
		function setParent(node){
			if(!node.parentNode || node.parentNode == me.getRootNode()){
				return;
			}
			var parentNode = node.parentNode;
			var state = 0;
			var sign = 0 ;
			parentNode.eachChild(function(child){
				if(child.get('checked')){
					state++;
				} else if (!child.get('checked')) {
					sign++;
				}
			});
			if(state == 0){
				parentNode.set('checked',false);
			}
			else {
				parentNode.set('checked', true);
			}
			if(sign > 0 && sign < parentNode.childNodes.length){
				Ext.fly(me.getView().getNode(parentNode)).down('input').addCls('x-tree-checkbox-noall');
			} else if( sign == 0 ){
				Ext.fly(me.getView().getNode(parentNode)).down('input').removeCls('x-tree-checkbox-noall');
			}
			setParent(parentNode);
		}
		setChild(node);
		setParent(node);
	},
	changeChildNode : function(node,callback){
		var me = this;
		if(!node.hasChildNodes()){
			return ;
		}
		node.eachChild(function(child){
			callback(child);
			me.changeChildNode(child,callback);
		});
	},
	selectAll : function(){
		var me = this;
		var treeRoot = me.getRootNode( );
		me.changeChildNode(treeRoot, function(childNode){
			childNode.set('checked', true);
			var treeView = me.getView( );
			var nodeHtml = treeView.getNode(childNode);
			if( nodeHtml && Ext.fly(nodeHtml).down('input').hasCls('x-tree-checkbox-noall')){ //这个Node是否有x-tree-checkbox-noall样式

				Ext.fly(nodeHtml).down('input').removeCls('x-tree-checkbox-noall');
			}
		});
	},
	deselectAll : function(){
		var me = this;
		var treeRoot = me.getRootNode( );
		me.changeChildNode(treeRoot, function(childNode){
			childNode.set('checked', false);
			var treeView = me.getView( );
			var nodeHtml = treeView.getNode(childNode);
			if( nodeHtml && Ext.fly(nodeHtml).down('input').hasCls('x-tree-checkbox-noall')){ //这个Node是否有x-tree-checkbox-noall样式

				Ext.fly(nodeHtml).down('input').removeCls('x-tree-checkbox-noall');
			}
		});
	}

});

