#![allow(clippy::result_large_err)]

use anchor_lang::prelude::*;

declare_id!("6GfZfHsrmDXmaHvHqxhsDA2bm19sqsbXq4GJ6HUeCFXb");

#[program]
pub mod todo {
    use super::*;
 

 pub fn create_todo(ctx : Context<CreateTodo>,title : String)->Result<()>{
    let todo = &mut ctx.accounts.todo;
    todo.owner = *ctx.accounts.owner.key;
    todo.title = title;
    todo.is_done = false;
    Ok(())
 }

pub fn update_todo(ctx : Context<UpdateTodo>, title : String, is_done : bool)-> Result<()>{
let todo = &mut ctx.accounts.todo;
todo.title = title;
todo.is_done = is_done;
    Ok(())
}

pub fn delete_todo(_ctx: Context<DeleteTodo>, _title: String)-> Result<()>{
Ok(())
}

pub fn toggle_todo(ctx: Context<ToggleTodo>, title: String) -> Result<()> {
    let todo = &mut ctx.accounts.todo;
    todo.is_done = !todo.is_done;
    Ok(())
}

pub fn get_todo(_ctx: Context<GetTodo>, _title: String) -> Result<()> {
    // This instruction is mainly for reading data, no state changes
    Ok(())
}

pub fn list_todos(_ctx: Context<ListTodos>) -> Result<()> {
    // This instruction would be used to list all todos for an owner
    Ok(())
}
}

//states
#[account]
#[derive(InitSpace)]
pub struct Todo{
pub owner : Pubkey,
#[max_len(50)]
pub title : String,
pub is_done : bool
}

//instructions

#[derive(Accounts)]
#[instruction(title:String)]
pub struct CreateTodo<'info>{
#[account(mut)]
owner : Signer<'info>,
#[account(
init,
payer = owner,
space = 8 + Todo::INIT_SPACE,
seeds = [title.as_bytes(), owner.key().as_ref()],
bump
)]
todo : Account<'info,Todo>,

system_program : Program<'info, System>
}


#[derive(Accounts)]
#[instruction(title:String)]
pub struct UpdateTodo<'info>{
#[account(mut)]
owner : Signer<'info>,
#[account(
mut,
seeds = [title.as_bytes(), owner.key().as_ref()],
bump,
realloc = 8 + Todo::INIT_SPACE,
realloc::payer = owner,
realloc::zero = true
)]
todo : Account<'info,Todo>,

system_program : Program<'info, System>
}

#[derive(Accounts)]
#[instruction(title:String)]
pub struct DeleteTodo<'info>{
#[account(mut)]
owner : Signer<'info>,
#[account(
mut,
seeds = [title.as_bytes(), owner.key().as_ref()],
bump,
close = owner
)]
todo : Account<'info,Todo>,
system_program : Program<'info, System>
}

#[derive(Accounts)]
#[instruction(title:String)]
pub struct ToggleTodo<'info>{
#[account(mut)]
owner : Signer<'info>,
#[account(
mut,
seeds = [title.as_bytes(), owner.key().as_ref()],
bump
)]
todo : Account<'info,Todo>,
system_program : Program<'info, System>
}

#[derive(Accounts)]
#[instruction(title:String)]
pub struct GetTodo<'info>{
#[account(mut)]
owner : Signer<'info>,
#[account(
seeds = [title.as_bytes(), owner.key().as_ref()],
bump
)]
todo : Account<'info,Todo>,
system_program : Program<'info, System>
}

#[derive(Accounts)]
pub struct ListTodos<'info>{
#[account(mut)]
owner : Signer<'info>,
system_program : Program<'info, System>
}

